// Static server for the wam.studio local mirror. Usage: node wam-serve.mjs [port]
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const PORT = Number(process.argv[2] || 3000);
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), 'site');
const TYPES = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png',
  '.gif': 'image/gif', '.mp4': 'video/mp4', '.webm': 'video/webm', '.woff2': 'font/woff2', '.woff': 'font/woff', '.ico': 'image/x-icon', '.xml': 'application/xml',
  '.txt': 'text/plain; charset=utf-8', '.webmanifest': 'application/manifest+json', '.pdf': 'application/pdf',
};

function resolve(urlPath) {
  let p;
  try { p = decodeURIComponent(urlPath); } catch { p = urlPath; }
  if (p.includes('\0')) return null;
  const segs = p.split('/').filter((s) => s && s !== '.' && s !== '..');
  const base = path.join(ROOT, ...segs);
  const candidates = [];
  if (p.endsWith('/')) candidates.push(path.join(base, 'index.html'));
  else { candidates.push(base, base + '.html', path.join(base, 'index.html')); }
  for (const c of candidates) {
    try { const st = fs.statSync(c); if (st.isFile()) return c; } catch {}
  }
  return null;
}

const server = http.createServer((req, res) => {
  try {
    const u = new URL(req.url, 'http://localhost');
    const fp = resolve(u.pathname);
    if (!fp) {
      const live = 'https://wam.studio' + u.pathname + u.search;
      res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
      res.end(`<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Not in the local mirror</title><body style="font-family:system-ui,sans-serif;padding:12vh 8vw;line-height:1.5"><h1 style="font-size:2rem;margin:0 0 12px">Not in the local mirror yet</h1><p style="margin:0 0 8px"><code>${u.pathname.replace(/[<>&]/g, '')}</code> was not captured.</p><p style="margin:0 0 20px"><a href="${live}">Open it on the live site</a> &nbsp;Â·&nbsp; <a href="/">Back to the mirrored home page</a></p></body>`);
      return;
    }
    const ext = path.extname(fp).toLowerCase();
    const ct = TYPES[ext] || 'application/octet-stream';
    const st = fs.statSync(fp);
    const range = req.headers.range;
    if (range && /^bytes=\d*-\d*$/.test(range)) {
      const [a, b] = range.replace('bytes=', '').split('-');
      let start = a === '' ? Math.max(0, st.size - Number(b)) : Number(a);
      let end = a === '' || b === '' ? st.size - 1 : Math.min(Number(b), st.size - 1);
      if (isNaN(start) || isNaN(end) || start > end || start >= st.size) {
        res.writeHead(416, { 'Content-Range': `bytes */${st.size}` }); res.end(); return;
      }
      res.writeHead(206, { 'Content-Type': ct, 'Content-Length': end - start + 1, 'Content-Range': `bytes ${start}-${end}/${st.size}`, 'Accept-Ranges': 'bytes', 'Cache-Control': 'no-cache' });
      if (req.method === 'HEAD') { res.end(); return; }
      fs.createReadStream(fp, { start, end }).pipe(res);
      return;
    }
    res.writeHead(200, { 'Content-Type': ct, 'Content-Length': st.size, 'Accept-Ranges': 'bytes', 'Cache-Control': 'no-cache' });
    if (req.method === 'HEAD') { res.end(); return; }
    fs.createReadStream(fp).pipe(res);
  } catch (e) {
    res.writeHead(500, { 'Content-Type': 'text/plain' }); res.end('mirror server error: ' + String(e).slice(0, 120));
  }
});
server.listen(PORT, () => console.log(`wam.studio mirror on http://localhost:${PORT}/  (root: ${ROOT})`));
