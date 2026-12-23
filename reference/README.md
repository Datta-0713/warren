# Reference clone — wam.studio (Warren & Mahoney)

A local, browsable capture of <https://wam.studio/> taken on 23 December 2026 for study and comparison with our own site (`../morrow/`).

**This repo holds the clone's code and pages only (about 20 MB), plus a 20 MB REA recording of the live site in `rea-agent-env/` (see "REA recording" below). The reference's photography and films (50 mp4 = 812 MB, ~2,080 image files = 281 MB) are not included** — see "Media" below.

## Run it

```bash
node serve.mjs 3000        # http://localhost:3000/
```

No dependencies, Node 20+. Port is optional (default 3000). Unknown routes show a small "Not in the local mirror yet" page with a link to the live URL. Without the media folder, image and video slots in the pages are broken on purpose (the markup still shows the paths and alt text).

## Contents of `site/`

- **280 captured pages**, one folder per route with `index.html`: home (`index.html`), `work/` + `work/<slug>/`, `news/` + `news/<slug>/` + `news/perspectives/` + news category pages, `practice/`, `people/` + `people/grid/`, `careers/`, `contact/`, `sector/<slug>/`, `service/<slug>/`, `info/awards/`, `info/privacy/`, `info/supplier-code-of-conduct/`, `privacy/`, `search/`.
- **Two page fragments:**
  - `acknowledgement/index.html` — the opening screen: blue "Acknowledgement of Country" with the ocean film masked inside the W-A-M letterform. The home page's script refetches it at runtime and injects it as the splash overlay; this is what produces the intro sequence in the clone.
  - `splash-screen-in/index.html` — alternate splash fragment referenced by the site's JS.
- `_astro/` — the compiled bundles (`Layout…js`, `page…js`, `barba`, `lenis`, `swiper`, `masonry`, `plyr`) and the stylesheet.
- `fonts/` — ABC Die Grotesk A/B/C woff2.
- `favicon/` and root `*.svg` — icons and cursor SVGs.
- Every page's `<style>` block is inline in its HTML (the site inlines its critical/utility CSS), so the styling is readable straight from the page source.

## Media (not in this repo)

The reference pages load their imagery and films from `/strapi/uploads/...` (imgproxy-style WebP variants for photos, `.mp4` for films). That folder is ~1.1 GB and was left out of the repo so the repo stays reviewable and pushable. Pages that reference those paths will show broken media locally; the paths themselves are intact and show exactly which assets the reference uses where.

On the machine where the study was done, the complete clone with media still runs at `http://localhost:3000/` (all 278 content pages returned HTTP 200, 0 missing assets, 0 console errors in Chrome at 1440×900; the opening sequence played).

`capture.mjs` is the crawler that produced the full capture (Playwright driving real Chrome, because the live site sits behind a Cloudflare bot check; videos were re-fetched in full from inside the page with `fetch()` because the site serves them as HTTP 206 partials). It is kept for provenance and is not needed to view the mirror.

## What was changed in the capture

- Absolute `https://wam.studio/...` URLs in HTML/CSS/JS/JSON/SVG text files were rewritten to root-relative paths so the site runs on localhost.
- Cloudflare's injected scripts (`/cdn-cgi/...`, `email-decode.min.js`, the `precursor/main.js` loader) were stripped from the saved HTML — they 404 offline and are not part of the site.
- One quirk of the live site's own HTML was left untouched: some project video players carry `data-poster="/strapi"` (a broken poster on the live site too).

## REA recording — `rea-agent-env/`

Alongside the browsable pages there is a **structured recording of the live site made with REA** (Reverse Engineer Anything, `rea-agents@7.1.0`). It is not a website; it is the *evidence* a reviewer or an agent can query: what the real site's DOM, accessibility tree, viewport and network looked like in a real Chrome session.

- Made with `rea capture-browser-scenario scenario.json --evidence_output … --detail complete` against the live `https://wam.studio/` (visible Chrome window so it passes Cloudflare), then packaged with `rea environment-build … --name wam-studio`.
- **8 pages, 17 actions, 18 recorded steps**, each with DOM, accessibility tree and a screenshot: `/`, `/work`, `/work/heke-rua-archives-new-zealand`, `/news`, `/news/one-new-zealand-stadium-at-te-kaha-opens`, `/practice`, `/people`, `/careers`, `/contact`.
- **1,192 events** (241 requests, 238 responses, 166 retained response bodies ≈ 12 MB, 6 console messages, 7 failed requests), recorded with response headers and bodies.
- `rea-agent-env/envs/wam-studio/evidence.json` (~20 MB) is the whole recording. The bundle also carries REA's `manifest.json`, a `Dockerfile` that serves it over MCP (`agent-env run .`, needs Docker), a smoke check, and the scenario used (`scenario.json`).
- The MCP tool surface derived from the recording is minimal (wam.studio is a static Astro site with no same-origin JSON API — the only modelled endpoint is Cloudflare's challenge `precursor` POST), so treat the evidence file as the deliverable and the env as a replayable container for it.
- One Vimeo player-analytics `session-id` value was redacted before publishing. Details and caveats are in [`rea-agent-env/NOTES.md`](rea-agent-env/NOTES.md).

## Rights

This is a study capture of a third party's public website — pages, photographs, films, typeface and code belong to Warren & Mahoney and their respective authors. It is kept for private comparison and review only; do not republish, redeploy or redistribute it.
