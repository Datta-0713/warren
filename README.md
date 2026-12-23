# Warren & Mahoney study — reference clone + Morrow concept site

Two things live in this repo, side by side, for review:

| Folder | What it is |
| --- | --- |
| [`reference/`](reference/) | A **local clone of the reference site**, [wam.studio](https://wam.studio/) (Warren & Mahoney, architecture), captured page-by-page on 23 December 2026 so the real site can be studied offline and compared with ours. **Code, markup, styles and fonts only — photography and film are not in this repo** (see below). |
| [`reference/rea-agent-env/`](reference/rea-agent-env/) | A **REA recording** of the live reference site: 8 pages recorded in real Chrome with DOM, accessibility tree, screenshots and 1,192 network events (evidence ~20 MB), packaged as an AgentEnv bundle. Not a website — the structured "how the original actually behaves" evidence for a reviewer. |
| [`morrow/`](morrow/) | **Morrow Architects** — our own concept site built from studying the reference: a fictional people-first architecture practice with studios in Bengaluru and Hyderabad. Next.js 16 App Router, React 19, TypeScript (strict), CSS Modules, GSAP + Lenis. |

Repo weight: about 56 MB (1,000 files): ~36 MB for the browsable clone + Morrow, ~20 MB for the REA recording. The reference's full media library (50 project films = 812 MB, ~2,080 photos = 281 MB) is **deliberately excluded** — see "Why the media is not here".

## Reference clone (`reference/`)

```bash
cd reference
node serve.mjs 3000        # http://localhost:3000/
```

No install, Node 20+. If port 3000 is taken, pass another port.

**What is in the repo (about 20 MB):**

- `reference/site/` — 280 captured pages: `index.html` (home), then one folder per route (`work/<slug>/index.html`, `news/<slug>/index.html`, `practice/`, `people/`, `people/grid/`, `careers/`, `contact/`, `sector/<slug>/`, `service/<slug>/`, `info/awards/`, `info/privacy/`, `info/supplier-code-of-conduct/`, `news/perspectives/`, `news/<category>/`, `search/`, …), plus 2 page fragments:
  - `acknowledgement/index.html` — the home page's opening screen (blue "Acknowledgement of Country" with the ocean film masked inside the W-A-M letterform). The home page's script refetches this fragment at runtime; it is why the opening sequence exists in the clone.
  - `splash-screen-in/index.html` — alternate splash fragment referenced by the site's JS.
- `reference/site/_astro/` — the site's compiled JavaScript bundles (`Layout…js`, `page…js`, `barba`, `lenis`, `swiper`, `masonry`, `plyr`) and its stylesheet.
- `reference/site/fonts/` — ABC Die Grotesk A/B/C woff2.
- `reference/site/favicon/`, `*.svg` — icons and cursor SVGs.
- `reference/serve.mjs` — tiny static server (Range support, MIME map); unknown paths return a "Not in the local mirror yet" page linking to the live URL.
- `reference/capture.mjs` — the Playwright crawler used to take the capture (provenance only; not needed to view).
- `reference/rea-agent-env/` — the **REA recording** of the live site (see "REA recording" below).

### REA recording (`reference/rea-agent-env/`)

A second, independent capture of the live site made with REA (Reverse Engineer Anything), the reverse-engineering toolkit, instead of the crawler. It is what to read when the question is *"how does the original actually behave"* rather than *"what does its markup look like"*.

| | |
| --- | --- |
| Command | `rea capture-browser-scenario scenario.json --evidence_output rea-wam-site.evidence.json --detail complete`, then `rea environment-build <record> . --name wam-studio` (`rea-agents@7.1.0`) |
| Pages recorded | 8 templates: `/`, `/work`, `/work/heke-rua-archives-new-zealand`, `/news`, `/news/one-new-zealand-stadium-at-te-kaha-opens`, `/practice`, `/people`, `/careers`, `/contact` |
| Steps | 18 (17 actions; a settle wait after each `goto`), every one `completed` |
| Per step | sanitised URL, full DOM (~57–259 KB), accessibility tree, viewport screenshot (PNG) |
| Events | 1,192 retained — 241 requests, 238 responses, 468 network-content entries, 232 request-finished, 7 failed, 6 console; **166 response bodies (~12 MB)**; 100 low-value events dropped to fit the allocation budget (`completeness: incomplete`, section `events`) |
| Bundle | `envs/wam-studio/evidence.json` (~20 MB, the recording), `manifest.json`, `Dockerfile`, `env.toml`, `artifacts/…/verify.py`, `tasks/smoke.json`, plus `scenario.json` and `NOTES.md` |
| Run | `agent-env run .` (needs Docker) or `rea environment-serve …/manifest.json --evidence …/evidence.json [--replay-only]` |

**Honest caveats**

- The recording is a *sample* of 8 routes out of 280 — one per template — not the whole site. The browsable clone in `reference/site/` covers all 280.
- wam.studio is a static Astro site with no same-origin JSON API, so the MCP tool surface REA derives is minimal: 1 tool, and it is Cloudflare's own `/cdn-cgi/challenge-platform/…/precursor` POST (71 other-origin requests such as Vimeo player/CDN are excluded). 0 of the 1 tools are served from state; the server answers by replay. **Treat `evidence.json` as the deliverable, not the env's tool list.**
- One opaque random Vimeo player-analytics `session-id` value was replaced with `redacted-vimeo-player-session` (8 occurrences) before publishing; nothing secret is in the recording. REA's build warning about "credential-like names" referred to those beacons and the standard `access-control-allow-credentials` header.
- On the capture machine REA exited with code 1 and a Windows `Reparse path component` self-test message after writing its output; the evidence file is complete (all 18 steps `completed`, all artifacts `captured`).
- Same rights as `reference/site/`: recorded content is Warren & Mahoney's; review only, do not republish.

**What is not in the repo:** `reference/site/strapi/uploads/` — the reference's own photography and films (50 mp4 project videos, ~2,080 image files in several sizes). Pages in the clone still point at `/strapi/uploads/...`, so without that folder images and videos show as broken locally. On the machine where the study was done the full clone (pages + media, ~1.1 GB) still runs at `http://localhost:3000/`; `capture.mjs` documents how it was taken.

**Honest notes about the capture**

- Absolute `https://wam.studio/...` URLs in text files were rewritten to root-relative paths so the site runs locally. Cloudflare's injected `/cdn-cgi/...` scripts were stripped (they do not exist offline).
- When the full mirror (with media) was tested in Chrome at 1440×900, all 278 content pages returned HTTP 200, with 0 missing assets and 0 console errors; the opening sequence played and the home sections rendered. Two project pages produced an "unload is not allowed" policy notice from the live site's own third-party embeds.
- A handful of project video players carry `data-poster="/strapi"` — a quirk in the live site's own HTML, kept as-is.
- `reference/` is a study capture of a third party's public site (markup, scripts, styles, typeface). **Review only — do not republish or redeploy it.** All rights stay with Warren & Mahoney and their suppliers.

## Morrow — our version (`morrow/`)

```bash
cd morrow
npm install
npm run dev                # Next.js dev server — http://localhost:3000 (use -p 3001 if the clone runs on 3000)
npm run build && npm run start   # production build: 58 static pages
npm run typecheck          # tsc --noEmit
npm run lint               # eslint
```

Node 20+, npm 10+. No environment file, database, CMS or API key: every page is static and renders from typed local data. Inter Tight and Inter are fetched by `next/font` at build time.

`morrow/` excludes `node_modules/` and `.next/` (restored by `npm install`). `SITE_ORIGIN` in `morrow/lib/data/site.ts` is a placeholder (`https://morrowarchitects.example`) to change before any real deployment.

### Where things are in `morrow/`

```
app/             routes (App Router pages, layout, global CSS, icons, manifest, sitemap, robots, 404)
components/      shell (header, menu overlay, footer), overlays, home sections, inner-page primitives, search
lib/data/        typed content: site, projects (23), people (38), news (15), practice, careers (5 roles), credits (66 photo credits + 1 film)
public/          images (66 WebP), media/hero-waves.mp4, generated icons and OG card
scripts/         gen-brand-assets.mjs (OG card and raster icons from inline SVG)
README.md        features, routes, accessibility, simulated features, deliberate deviations from the reference
STUDY.md         study of the reference: layout, motion, first-load sequence, scroll, interactions, responsive
DESIGN.md        palette + contrast table, typography, layout system, components, motion, decisions
CREDITS.md       every photo (Unsplash), the film clip (Pexels), fonts, libraries
```

Routes: `/`, `/work`, `/work/[slug]` (23), `/practice`, `/people`, `/news`, `/news/perspectives`, `/news/[slug]` (15), `/careers`, `/contact`, `/info/privacy`, `/info/supplier-code-of-conduct`, `/credits`, `/search`, plus 404, `sitemap.xml`, `robots.txt` and `manifest.webmanifest`.

## Reference vs our version — at a glance

| | `reference/` — wam.studio clone | `morrow/` — our version |
| --- | --- | --- |
| Built with | Astro output (static HTML + `_astro/*.js` bundles), Tailwind utility CSS, Swiper, Barba, Lenis | Next.js 16 App Router, React 19, TypeScript strict, CSS Modules, GSAP, Lenis |
| Pages | 278 mirrored content pages (+2 fragments) | 58 static (23 project details, 15 news articles, 3 Perspectives essays, lists, policies, search, credits, 404) |
| Typeface | ABC Die Grotesk (commercial licence) | Inter Tight + Inter (OFL, via `next/font`) |
| Home hero | Six-column bar grid reading "W" (flat colour bars filling from grey placeholders), short heading | Same grid proportions, mirrored top-to-bottom so it reads "M"; fitted whole on phones |
| Opening panel | Blue "Acknowledgement of Country" screen; ocean film masked inside the W-A-M letterform; content refetched from `/acknowledgement` | Full-screen blue opening panel; its own Pexels ocean clip inside the M bars; once per browser session; skipped for `prefers-reduced-motion` |
| Feature rows | Photo features with scroll-scrubbed colour bars tucked behind ("snake" parallax) | Four similar photo features with scrubbed colour bars, plain huge headline, quiet grey link |
| Filters | Drawer-style filters | Inline chip groups (keyboard friendly) |
| Imagery | Client photo library via imgproxy WebP variants (~2,080 files) — not in this repo | 66 WebP photos from Unsplash (1600 px long edge) in `public/images/`, credited in `CREDITS.md`, `/credits` and `lib/data/credits.ts` |
| Content | Real practice: projects, people, awards, news | Original fictional practice content set in India: 23 projects, 15 news items, 38 people, 5 illustrative roles |
| Extras | Search, news categories, privacy, supplier code | Search, credits page, privacy, supplier code, 404, manifest, sitemap/robots |
| Labels | Numbered eyebrows / kickers | Dropped site-wide; hierarchy carried by headings and display type |

Deliberate differences are listed in `morrow/README.md` ("Deviations from the reference, on purpose").

## Why the media is not here

The first push attempt included the reference's full media library and the pack was ~1.1 GB, which timed out against GitHub's push limit and is useless for a code review. Images and video cannot be read by a review model anyway, so this repo keeps only what can be reviewed: markup, styles, scripts, fonts, the reference's page structure, and all of Morrow.

The trace of how the full mirror was taken — crawl in real Chrome through Cloudflare, in-page `fetch` for range-served videos, URL rewriting, Cloudflare script stripping — is in `reference/capture.mjs` and summarised above. A second capture of the live site made with **REA** (recorded DOM, accessibility, screenshots and network for 8 pages, packaged as an AgentEnv bundle) is in `reference/rea-agent-env/`.

## What we want from the review

Context: Morrow is a portfolio piece built by studying the reference. We want a concrete, prioritised plan to improve our site — not a rebuild.

Suggested review focus:

1. **Fidelity of the experience vs the reference** — compare `reference/site/index.html` (+ bundles and the home `<style>`), the opening panel (`reference/site/acknowledgement/index.html`) and the scroll behaviour with `morrow/app/page.tsx`, `morrow/components/` (hero, opening panel `RevealController`, snake features) and the notes in `morrow/STUDY.md`. For runtime facts — the DOM *after* scripts ran, the accessibility tree, what each page requests and the response bodies (CSS/JS/JSON from `_astro/`, Strapi content) — use the REA recording in `reference/rea-agent-env/envs/wam-studio/evidence.json` (the live site is also still reachable at `https://wam.studio/`).
2. **Code architecture** — App Router server/client split, where `"use client"` is used and why, data modules in `lib/data/`, component boundaries, CSS Modules organisation (`*.module.css`), duplication or dead code, TypeScript strictness.
3. **Design system** — palette and contrast (`morrow/DESIGN.md` section 2), type scale, spacing, the bar-grid artwork system (`BarWeave`), consistency across inner pages.
4. **Accessibility & resilience** — no-JS fallback, `prefers-reduced-motion`, focus management in menu overlay / subscribe dialog, keyboard operation of rails and slider, heading order, alt text.
5. **Performance** — bundle weight (GSAP + Lenis + React), font loading, image sizing/`sizes`, video preload strategy, CLS/LCP risks.
6. **Content & IA** — is 23 projects / 15 articles / 38 people enough, what to cut or add, how to make the work pages stronger.
7. **What to do next** — a ranked improvement plan (quick wins → bigger bets), with the specific files involved.

## Notes

- Nothing in this repo contacts `wam.studio` at runtime (the mirror's 404 page only links to it).
- Morrow's photographs are under the Unsplash License and the ocean clip under the Pexels License; every one is credited in `morrow/CREDITS.md`.
- This repo is a study/portfolio artefact, not affiliated with Warren & Mahoney.
