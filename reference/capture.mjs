// Capture of the reference site (https://wam.studio/) in real Chrome (Playwright): crawl pages,
// save HTML + every same-origin asset, then rewrite absolute URLs to root-relative.
// Usage: node wam-mirror.mjs [maxPages] [--resume | seed1,seed2,...]
import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ORIGIN = 'https://wam.studio';
const BASE = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(BASE, 'site');
const MAX_PAGES = Number(process.argv[2] || 40);
let SEEDS;
if (process.argv[3] === '--resume') {
  try { SEEDS = JSON.parse(fs.readFileSync(path.join(BASE, 'queue-remaining.json'), 'utf8')); } catch { SEEDS = []; }
} else if (process.argv[3]) {
  SEEDS = process.argv[3].split(',').filter(Boolean);
} else {
  SEEDS = ['/', '/work', '/practice', '/people', '/news', '/news/perspectives', '/careers', '/contact', '/info/privacy', '/info/supplier-code-of-conduct', '/search'];
}
fs.mkdirSync(OUT, { recursive: true });

const TEXT_EXT = /\.(html|css|js|mjs|json|xml|svg|txt|webmanifest)$/i;
const SAFE_SEG = /^[A-Za-z0-9._~!$&'()*+,;=@% -]+$/;

function localPathFor(urlStr, contentType) {
  let u;
  try { u = new URL(urlStr); } catch { return null; }
  if (u.origin !== ORIGIN) return null;
  if (u.pathname.startsWith('/cdn-cgi/')) return null;
  let p;
  try { p = decodeURIComponent(u.pathname); } catch { p = u.pathname; }
  if (p.includes(':') || p.includes('\\')) return null;
  if (p.endsWith('/')) p += 'index.html';
  else if ((contentType || '').includes('text/html')) p += '/index.html';
  const segs = p.split('/').filter((s) => s && s !== '.' && s !== '..');
  if (!segs.length) return null;
  if (!segs.every((s) => SAFE_SEG.test(s))) return null;
  return path.join(OUT, ...segs);
}

const inflight = new Set();
const saved = [];
const fails = new Map(); // url -> reason
const refetch = new Set();
let bytesTotal = 0;

async function onResponse(resp) {
  let url = '';
  try {
    url = resp.url();
    if (!url.startsWith(ORIGIN + '/')) return;
    if (url.includes('/cdn-cgi/')) return;
    const st = resp.status();
    if (st !== 200 && st !== 206) return;
    const ct = (resp.headers()['content-type'] || '').toLowerCase();
    if (st === 206) { if (!ct.includes('text/html')) refetch.add(url); return; }
    if (ct.startsWith('text/event-stream')) return;
    const fp = localPathFor(url, ct);
    if (!fp) return;
    if (inflight.has(fp)) return;
    if (fs.existsSync(fp) && fs.statSync(fp).size > 0) return;
    inflight.add(fp);
    const body = await resp.body();
    fs.mkdirSync(path.dirname(fp), { recursive: true });
    fs.writeFileSync(fp, body);
    bytesTotal += body.length;
    saved.push({ url, ct: ct.split(';')[0], bytes: body.length });
  } catch (e) {
    if (url && !url.includes('/cdn-cgi/')) fails.set(url, String(e).slice(0, 90));
  }
}

/** Fetch a URL from inside the page (same-origin, browser credentials) and save it. */
async function browserFetchSave(page, url, expectText = false) {
  try {
    const res = await page.evaluate(async (u) => {
      const r = await fetch(u, { credentials: 'include' });
      const ct = r.headers.get('content-type') || '';
      const buf = new Uint8Array(await r.arrayBuffer());
      let bin = '';
      const CH = 0x8000;
      for (let i = 0; i < buf.length; i += CH) bin += String.fromCharCode.apply(null, buf.subarray(i, i + CH));
      return { status: r.status, ct, b64: btoa(bin), size: buf.length };
    }, url);
    if (res.status !== 200 || !res.size) { fails.set(url, 'fetch status ' + res.status + ' size ' + res.size); return false; }
    if (res.ct.toLowerCase().includes('text/html') && !expectText) { fails.set(url, 'got html instead'); return false; }
    const fp = localPathFor(url, res.ct);
    if (!fp) { fails.set(url, 'bad path'); return false; }
    const buf = Buffer.from(res.b64, 'base64');
    fs.mkdirSync(path.dirname(fp), { recursive: true });
    fs.writeFileSync(fp, buf);
    bytesTotal += buf.length;
    saved.push({ url, ct: res.ct.split(';')[0], bytes: buf.length });
    fails.delete(url);
    return true;
  } catch (e) { fails.set(url, 'browserFetch: ' + String(e).slice(0, 80)); return false; }
}

const browser = await chromium.launch({ channel: 'chrome', headless: false, args: ['--disable-blink-features=AutomationControlled'] });
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, locale: 'en-US' });
const page = await ctx.newPage();
page.on('response', onResponse);

const queue = [...SEEDS];
const seen = new Set(queue);
const visited = [];
let pagesDone = 0;

while (queue.length && pagesDone < MAX_PAGES) {
  const route = queue.shift();
  const guess = localPathFor(ORIGIN + route, 'text/html');
  if (guess && fs.existsSync(guess) && fs.statSync(guess).size > 0) { continue; }
  let status = 'ERR';
  let title = '';
  try {
    const resp = await page.goto(ORIGIN + route, { waitUntil: 'load', timeout: 60000 });
    status = resp ? resp.status() : '?';
    if (status !== 200) { visited.push({ route, status, title: '', at: new Date().toISOString() }); pagesDone++; console.log(`${String(pagesDone).padStart(3)}/${MAX_PAGES} ${status} ${route}`); continue; }
    await page.waitForTimeout(900);
    title = await page.title();
    // scroll through the page to trigger lazy images / dynamic modules
    await page.evaluate(async () => {
      const h = document.documentElement.scrollHeight;
      const step = Math.round(window.innerHeight * 0.8);
      for (let y = 0; y <= h; y += step) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 105)); }
      await new Promise((r) => setTimeout(r, 300));
      window.scrollTo(0, 0);
    });
    await page.waitForTimeout(650);
  } catch (e) {
    fails.set('PAGE ' + route, String(e).slice(0, 90));
    console.log(`  !! ${route} ${String(e).slice(0, 90)}`);
  }
  let hrefs = [];
  try { hrefs = await page.evaluate(() => [...document.querySelectorAll('a[href]')].map((a) => a.getAttribute('href'))); } catch {}
  let added = 0;
  for (const h of hrefs) {
    if (!h || !h.startsWith('/') || h.startsWith('//')) continue;
    const clean = h.split('#')[0].split('?')[0].replace(/\/+$/, '') || '/';
    if (clean === route) continue;
    if (/^\/(_astro|strapi|favicon|fonts?|cdn-cgi)\b/.test(clean)) continue;
    if (/\.(xml|pdf|jpe?g|png|webp|gif|svg|mp4|webm|zip|ico|css|js|json|txt|webmanifest)$/i.test(clean)) continue;
    if (clean.startsWith('/search')) continue;
    if (/[^\x20-\x7e]/.test(clean)) continue;
    if (!seen.has(clean)) { seen.add(clean); queue.push(clean); added++; }
  }
  visited.push({ route, status, title: title.slice(0, 70), at: new Date().toISOString() });
  pagesDone++;
  console.log(`${String(pagesDone).padStart(3)}/${MAX_PAGES} ${status} ${route}  "${title.slice(0, 40)}"  +${added}  q=${queue.length} files=${saved.length} ${(bytesTotal / 1048576).toFixed(1)}MB`);
  await page.waitForTimeout(250);
}

// re-fetch range-served media + anything that failed, from inside the browser session
const toFetch = [...new Set([...refetch, ...fails.keys()].filter((u) => u.startsWith(ORIGIN + '/')))];
if (toFetch.length) {
  console.log('refetching via page fetch:', toFetch.length, '...');
  let ok = 0;
  for (const url of toFetch) {
    const fp = localPathFor(url, 'application/octet-stream');
    // videos: localPathFor with non-html ct keeps the .mp4 name
    if (fp && fs.existsSync(fp) && fs.statSync(fp).size > 20000) continue;
    const isVideo = /\.(mp4|webm|mov)$/i.test(new URL(url).pathname);
    const good = await browserFetchSave(page, url, false);
    if (good) { ok++; console.log('  ok', (new URL(url).pathname.split('/').pop() || '').slice(0, 50)); }
    await page.waitForTimeout(60);
  }
  console.log('refetch ok:', ok);
}

fs.writeFileSync(path.join(BASE, 'queue-remaining.json'), JSON.stringify(queue, null, 1));
fs.writeFileSync(path.join(BASE, 'visited.json'), JSON.stringify(visited, null, 1));
fs.writeFileSync(path.join(BASE, 'misses.json'), JSON.stringify([...fails.entries()], null, 1));

// ---- rewrite absolute reference URLs to root-relative in text files ----
function walk(dir, acc = []) {
  for (const name of fs.readdirSync(dir)) {
    const p = path.join(dir, name);
    const st = fs.statSync(p);
    if (st.isDirectory()) walk(p, acc); else acc.push(p);
  }
  return acc;
}
let rewritten = 0;
for (const fp of walk(OUT)) {
  if (!TEXT_EXT.test(fp)) continue;
  let s = fs.readFileSync(fp, 'utf8');
  const before = s;
  s = s.replace(/https:\\\/\\\/(?:www\\.)?wam\.studio\\\//g, '\\/');
  s = s.replace(/https?:\\\/\\\/(?:www\.)?wam\.studio/g, '');
  s = s.replace(/https?:\/\/(?:www\.)?wam\.studio\//g, '/');
  s = s.replace(/(["'(=\s])\/\/(?:www\.)?wam\.studio\//g, '$1/');
  s = s.replace(/https?:\/\/(?:www\.)?wam\.studio(?=["'\s,);])/g, '');
  if (s !== before) { fs.writeFileSync(fp, s); rewritten++; }
}
console.log('text files rewritten:', rewritten);

const byCt = {};
for (const f of saved) { const k = (f.ct || '?').split(';')[0]; byCt[k] = byCt[k] || { n: 0, mb: 0 }; byCt[k].n++; byCt[k].mb += f.bytes / 1048576; }
console.log('saved this run:', saved.length, 'total MB:', (bytesTotal / 1048576).toFixed(1));
for (const k of Object.keys(byCt).sort()) console.log('  ', k.padEnd(24), String(byCt[k].n).padStart(4), byCt[k].mb.toFixed(1) + ' MB');
console.log('misses:', fails.size, JSON.stringify([...fails.entries()].slice(0, 6)));
console.log('queue remaining:', queue.length, JSON.stringify(queue.slice(0, 12)));
await browser.close();
