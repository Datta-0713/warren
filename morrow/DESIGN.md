# DESIGN.md — Morrow Architects

**Morrow** is an old word for tomorrow. Morrow Architects is a fictional people-first architecture and urban-design practice — since 1994, 120+ people across Bengaluru and Hyderabad — working on campuses and libraries, transit and civic space, workplaces, housing and craft; publishing essays ("Perspectives") and running an in-house research cell. It leads with **culture, climate and craft**.

Built as a close study of Warren & Mahoney (wam.studio): the same 7-item navigation, the same home-page section order and purpose, the same flat-colour bar-grid artwork, the same first-load sequence and motion grammar — rebuilt from scratch on a different stack with an original name, mark, wordmark, TypeScript data and copy. See `STUDY.md` for the reference analysis.

---

## 1. Brand

- **Name**: Morrow Architects (short: Morrow). **Tagline**: *"With ease, with everyone."* **Home `h1`**: *"Buildings for everyday life."*
- **Voice**: plain, short, confident; no jargon, no slogans stacked on slogans; people first, climate honest, craft proud.
- **Mark**: three equal vertical bars on a 20×20 grid — the same bar-and-gutter language as the page artwork (`components/Logo.tsx`). Favicon: the three bars in white on an Ink rounded square (`app/icon.svg`); raster icons and the Open Graph card are generated from inline SVG by `scripts/gen-brand-assets.mjs`.
- **Lockup**: bar mark + **MORROW** in the display face, weight 600, tracked 0.16em, with a smaller sentence-case "Architects" after a hairline rule on wide screens. The link is labelled "Morrow Architects — home".
- **Origin story**: founded in 1994 in Bengaluru by Meera Sahasrabudhe and Kabir Rao as a two-person studio above a printing press on Avenue Road; second studio in Hyderabad (2011); research cell "The Ground Floor" (2016). 120+ people, 32 years, 60+ built works. Company details are India-based only (Bengaluru and Hyderabad studios); no Indian naming theme, no Hindi.
- **Sections the brand owns**: campuses & schools, public libraries, civic & transit, workplace, housing & adaptive reuse, craft residencies.

## 2. Palette — white ground, ink type, ten flat bar colours

| Token | Hex | Role |
|---|---|---|
| `--paper` | `#FFFFFF` | Page ground (pure white), text on dark surfaces |
| `--ink` | `#101214` | Primary type, footer, dark surfaces |
| `--blue` | `#16679E` | Intro panel ground; bars |
| `--red` | `#EE1D23` | Bars |
| `--maroon` | `#5C2B2B` | Bars |
| `--orange` | `#DE6B1E` | Bars; Practice panel; accent alias `--laterite` |
| `--yellow` | `#F6CE2B` | Bars; accent alias `--marigold` |
| `--pink` | `#E27D8F` | Bars; accent alias `--laterite-tint` |
| `--aqua` | `#0FB1C4` | Bars; accent alias `--teal` |
| `--sage` | `#84B08D` | Bars; accent alias `--khaki` |
| `--forest` | `#2F5A2F` | Bars |
| `--muted` | `#5B6167` | Secondary text |
| `--grey-line` | `#B4B8BC` | Quiet display text (second hero line, quiet links), large sizes only |
| `--grey-panel` | `#ECECEC` | Closed/placeholder bar colour before a weave fills |

The ten bar colours are taken from the reference's measured swatches (sage, forest, aqua, red, maroon, yellow, pink, blue, orange). The older semantic names (`--monsoon`, `--laterite`, `--marigold`, `--teal`, `--khaki`, `--laterite-tint`) remain as aliases so tone keys in components and data resolve to the new swatches without churn. Flat fills only — no gradients, no shadows, no tints on the ground.

**Weave tones** (used by inner-page panels and the menu art; the opening panel is its own blue sheet with the film clip, not a weave):

| Tone key | Panel ground | Line 1 | Line 2 | Light bars |
|---|---|---|---|---|
| `spectrum` | white | ink | `--grey-line` | multi-colour grid |
| `laterite` | `#DE6B1E` (Practice) | `#000` | `#CF7B40` | `#ECECEC` |
| `teal` | `#E27D8F` (People) | `#000` | `#DCA4AE` | `#ECECEC` |
| `marigold` | `#3D9BC8` (Careers) | `#000` | `#A9C9DC` | `#ECECEC` |
| `monsoon` | `#16679E` (blue swatch set; kept for tone keys) | `#fff` | `#9DB9CE` | `#3F8DBD` |

**Contrast checks** (WCAG 2.1, computed):

| Pair | Ratio | Verdict |
|---|---|---|
| Ink `#101214` on white | 18.9 : 1 | AAA — body + headlines |
| Muted `#5B6167` on white | 6.2 : 1 | AA — secondary text |
| White on Blue `#16679E` | 5.9 : 1 | AA — intro panel text |
| Black on Orange panel `#DE6B1E` | 7.2 : 1 | AAA — Practice hero |
| Black on Pink panel `#E27D8F` | 6.8 : 1 | AAA — People hero |
| Black on `#3D9BC8` panel | 6.9 : 1 | AAA — Careers hero |
| `#B4B8BC` on white | 2.0 : 1 | Decorative/quiet display only — never body copy; the quiet `arrowLink` uses it at ≥ 1 rem and turns Ink on hover/focus |

The saturated swatches are used for artwork and surfaces behind type, never as small text on white.

## 3. Typography

- Reference: ABC Die Grotesk — commercial, not free → replaced.
- **Display + text**: **Inter Tight** (SIL OFL 1.1) weights 500/600; headlines weight 500, letter-spacing −0.02em to −0.03em. Loaded by `next/font/google` and self-hosted.
- **Body**: **Inter** (SIL OFL 1.1) weights 400/500/600; base 16 px, body 20 px / 1.5, small 16/24, label 12/16 uppercase tracking .06em.
- **Scale (desktop)**: hero `h1` fluid to ~6.5rem, section `h2` 40/46 → 28/34. Mobile hero 44–56/1.04.
- Counters and dates: `font-variant-numeric: tabular-nums` (`.num`).

## 4. Layout & tokens

- `html` 16 px base; fluid type via `clamp()`.
- **Gutter** `--gutter`: fluid, 40 px on desktop — mirrors the reference's 36 px side inset.
- **Header**: fixed; logo lockup left, search + burger right. Ink on white; turns white over the intro panel and dark surfaces.
- **Grid**: CSS grid utilities in `globals.css` (`.wrap`, 14-column `.row` helpers) for editorial sections.
- **Bar-grid model** (`components/BarWeave.tsx`): every layout is a list of blocks placed on a column grid — `{ c: column index, s: span, t: top %, b: bottom %, k: swatch }`. Grids (percent of box width): desktop `inset 2.5, col 9.78, gutter 7.27` (measured from the reference hero at 1440: 138 px columns, 102 px gutters, 36 px inset); mobile hero `inset 5, col 12.6, gutter 6.8` (the whole five-column "M" fitted across the width so the letter still reads on a phone — the reference crops its "W" to a corner here); fitted mobile inner pages `inset 5, col 18.5, gutter 6`.
  - **Hero composition — the "M"**: the reference's six-column artwork reads as a "W"; Morrow's hero is that exact composition flipped top-to-bottom (`flipV`) so it reads as an "M" for Morrow. **Row stops**: `0 → 20.9% → 79.6% → 100%` (the reference's 0 / 20.4 / 79.1 / 100 mirrored).
  - **Hero blocks** (desktop, painted back to front): wide strips first — forest over cols 0–1 (0–20.9%), aqua under cols 1–2 (79.6–100%), orange over cols 2–3 (0–20.9%); then col 0 sage 20.9–100%, col 1 red 0–79.6%, col 2 maroon 20.9–79.6%, col 3 yellow 20.9–100%, col 4 blue 0–79.6% + pink 79.6–100%, col 5 maroon (full). Mobile uses the same blocks without col 5.
  - **SPECTRUM_VARIANT** (Work, Contact): the same rules on white — wide aqua/orange/forest strips behind blue/red/maroon/yellow/pink/maroon columns (not mirrored; inner pages keep the reference's direction).
  - **PAGE / PANEL** (inner tone panels, menu): a single flat ground with lighter bars cut into it, top-aligned to the same row stops.
  - **BAND**: subscribe strip and 404 — orange, aqua, yellow, pink in wide spans.
  - **PAIR**: home partnership art — three columns, orange/sage with an aqua top strip and yellow base strip.
  - **FOOTER**: the skyline on ink — orange/pink/sage/blue/maroon/forest with aqua and yellow wide strips.
  - No block ever crosses another column's edge; wide strips sit behind full columns; gutters are equal everywhere; the ground between bars is always white (or the panel colour), never a tint.
- **Animation hooks**: each block carries `--d` (stagger delay: `90 + col·95 + (top>0 ? 70 : 0)` ms). Closed state (`.js` only): `.barBg` scaled to 0 vertically over a `--grey-panel` placeholder; open state `.in`: colour sweeps down from the top of each block with `--ease-out`.
- **Radii**: 0 on images and bars; circles only for icon buttons. **Borders**: 1 px hairlines (`--ink-14`). **Shadows**: none.
- **Easing**: `--ease-out: cubic-bezier(.215,.61,.355,1)`; `--ease-std: cubic-bezier(.4,0,.2,1)`.
- **Z-index**: header 50 · menu 40 · pattern 1–4 · content 5 · modal 60 · intro 70 · skip-link 80.

## 5. First-load sequence and motion (GSAP + Lenis, no WebGL)

| Moment | Implementation |
|---|---|
| Boot cover | Inline script in `layout.tsx` sets `<html data-boot>` and paints a fixed blue curtain (`html[data-boot]::before`, `--blue`) so no white flash precedes the intro. Removed in the Preloader's layout effect. |
| Intro panel (first visit per session) | `components/Preloader.tsx`, rebuilt from the reference's real opening: a full-screen `--blue` sheet. Brand row (bars + MORROW ARCHITECTS) fades in; two masked heading lines "With ease," / "with everyone." rise (`yPercent 112 → 0`); paragraph fades. The hero's own "M" shape (`heroMaskRects()` from `BarWeave.tsx`) is cut out of the sheet with inline SVG `mask`s (`morrowHeroMaskD` / `morrowHeroMaskM`); the open-licence ocean clip (`public/media/hero-waves.mp4`) plays inside those bars, dimmed at first under a blue `#0D5B8C` tint that clears over 2.2 s. After ~4 s the opening words fade first (0.4 s), then the sheet fades out (1.0 s) to reveal the closed hero — grey placeholder bars — and only at the last frame does `finish` set `sessionStorage['morrow-preloader'] = '1'`, unlock scroll and call `onDone` so the hero fills. Skipped for `prefers-reduced-motion` (no video), never rendered without JS. |
| Hero fill | When the sheet is gone, `RevealController` adds `.in` to `[data-weave]`; grey placeholders at 0% / 20.9% / 79.6% / 100% fill with colour from the top of each column, wide top strips last (`--d` delays). |
| Smooth scroll | Lenis (rAF, lerp .1; off for reduced motion). |
| Scroll reveal | `[data-weave]` gets `.in` when scrolled into view (CSS transitions); `[data-reveal]` fades/rises (optional `data-reveal-delay`); `[data-parallax]` drifts vertically ≥ 768 px. |
| Word strip | `WordStrip`: huge "with ___" line cycling seven words in a masked slot (2.3 s interval), statement below. `aria-hidden` slot, labelled heading; reduced motion holds one word. |
| Project rail | `ProjectRail` + `useRail`: track translated with GSAP, auto-advance, pointer drag, prev/next buttons, arrow keys, "n of m" labels. |
| News rail | Same rail primitive with cards. |
| Snake features | `SnakeFeature` (the reference's `section.snake-parallax-container`, not a pinned card): a white-ground photo (4:5 on phones, 16:9 ≥768) under a band of white space; the artwork layer sits behind its top edge on the measured six-column grid (inset 1.75%, col 11.37%, gutter 5.68%; box 1425:975; columns 5.56%→97.37%, top/bottom strips 16.53% tall). On scroll (GSAP ScrollTrigger, trigger `top 92%` → `top 28%`, `scrub 0.6`) full columns rise from behind the photo and top strips slide in from alternating sides. Below the photo: a huge plain ink headline (fluid to 60 px, 1.05 leading), then a quiet `#BEBEBE` link "Read More" / "View Project" that turns ink and underlines on hover/focus. Artwork layer hidden below 768 px, as on the reference. No captions, quotes, cards, numbers or kickers on the image. |
| Hover | Image zoom 1.04 inside `.media`; `.arrowLink` quiet grey with underline sweep to Ink (`.linkLight`: white); menu links and pattern tint on hover. |
| Menu overlay | White sheet: nav column set right, huge Work / Practice / People, small News · Perspectives · Careers · Contact row, no numbers, no rules, no captions; the lower half is filled with `BarWeave layout="panel"`; hovering Practice / People / Careers tints the pattern; bar-grid block in menu link positions; burger morphs to a cross; body scroll locked; focus trapped. |
| Subscribe modal | Native `<dialog>`: backdrop fade, panel rises, form → "Thank you". |
| Reduced motion | Preloader skipped, every weave `.in` immediately, reveals visible, Lenis off, auto-advance off, parallax off. |
| No JS | `.js` gates all closed states; without it bars render filled, rails are static lists, subscribe becomes a `mailto:` link. |

## 6. Interaction plan

- **Header**: logo → `/`; search icon → `/search`; burger toggles menu (`aria-expanded`, `aria-controls="site-menu"`, focus trap, Esc, scroll lock).
- **Menu**: Work · Practice · People (huge) + News · Perspectives · Careers · Contact (small row).
- **Home**: hero artwork + `h1`; word strip; project rail (17 featured projects, counter, prev/next, drag, keyboard, CTA → `/work`); partnership block (art left, two statements right: "Nothing great is made alone" → `/people`, "Architecture at the intersection" → `/practice`); four snake-parallax features (photo with colour bars behind its top edge, huge plain headline, quiet grey link) → news article, project, essay, guide; subscribe strip → modal; news rail; accolade line; footer.
- **Subscribe modal** (`SubscribeDialog`): name and email fields; validates; on submit shows a thank-you state, client-side only (clearly noted as a demo); Esc/backdrop/✕ close; focus returns to trigger.
- **Work**: filter chips by Service and Sector; result count announced; cards link to project pages.
- **Project page** (`/work/<slug>`): title + editorial line, hero image, facts (Client, Location, Sector, Status, Year, Area), narrative chapters, pull-quote, gallery, prev/next.
- **Practice**: orange tone panel "Collective practice / Designing with – not for"; intro; studio slider; three pillars; Services and Sectors lists (un-numbered); approach lists; stats.
- **People**: pink tone panel "Collective experience / People make the place"; List / Grid toggle; filters for studio, position group and discipline; monogram tiles (no photos of real people).
- **News / Perspectives**: category chips; featured cards; subscribe strip. `/news/perspectives` lists Perspectives essays.
- **News article** (`/news/<slug>`): heading, date, hero image, lead, chapters, quote, author card, related items.
- **Careers**: blue tone panel; intro; five roles with `mailto:careers@morrowarchitects.in` apply links; "Join us" blocks; quote cards; note that roles are illustrative.
- **Contact**: white ground with spectrum bar-grid panel; two studios (address, `tel:`, `mailto:`), media and careers blocks, map links (`rel="noopener"`).
- **Search**: client-side index over projects, news, people and pages; query mirrored to `?q=`.
- **Legal**: `/info/privacy`, `/info/supplier-code-of-conduct` — original short texts, no numbering/kickers.
- **404**: own not-found page with the band artwork and links.

## 7. Language

English only. Company details are India-based; no Devanagari/Hindi, no Indian visual theme.

## 8. Assets (open-licence)

- **Photography**: 66 WebP files in `public/images/` (1600 px wide, quality 80), from **Unsplash** under the Unsplash License (free to use, no attribution required; credited anyway). Each credit row records file, key, original title/alt, photographer, licence, licence URL and source page (`lib/data/credits.ts`, `CREDITS.md`, `/credits`). Alt text in the data files describes what is actually in each photograph.
- **Moving image**: `public/media/hero-waves.mp4` (1280 px wide, H.264, no audio, 8 s, ~1.1 MB) with poster `public/media/hero-waves.jpg` — "Water Crashing Over The Rocks" by **Peter Fowler**, from Pexels under the Pexels License (https://www.pexels.com/video/water-crashing-over-the-rocks-1093662/). Re-encoded from the 1920×1080 original with ffmpeg. It plays only inside the opening panel's "M" bars; the settled hero and every other page remain flat colour and still images. Credited in `CREDITS.md`, `/credits` and `README.md`.
- **People**: monogram tiles (no photographs of real people).
- **Brand raster**: `public/og.png`, `app/apple-icon.png`, `app/icon.png`, `public/icon-192.png`, `public/icon-512.png`, `public/favicon.png` generated from inline SVG.

## 9. Stack & structure

- Next.js 16 App Router, React 19, TypeScript strict, CSS Modules, GSAP (+ ScrollTrigger), Lenis. No Tailwind, no WebGL.
- `app/` routes, `components/` shell + sections, `lib/data/` typed content, `lib/` hooks and helpers, `scripts/gen-brand-assets.mjs`, `public/images/`.

## 10. Known deviations from the reference

- **Stack**: Astro + Tailwind + Swiper + Barba → Next.js App Router + CSS Modules + own GSAP rails/transitions, as briefed.
- **Typeface**: ABC Die Grotesk (commercial) → Inter Tight + Inter (OFL).
- **Hero letter and mobile fit**: the reference's opening artwork reads as a "W"; Morrow's is mirrored top-to-bottom so it reads as an "M", and on phones the whole five-column "M" is fitted to the width where the reference crops its composition to a corner. The opening clip is an openly licensed ocean film from Pexels, masked by the hero's own bar rectangles, in place of the reference's own footage.
- **Feature copy, not reference copy**: the four home features keep the reference's form (photo, bars behind the top edge, huge headline, grey link) with Morrow's own stories and photographs.
- **Index numbers and kickers**: removed across pages (services, sectors, pillars, roles, project cards, page labels) for a cleaner read; headings carry the hierarchy alone.
- **People and menu art** use monogram tiles and the bar-grid instead of staff portraits and video.
- **Subscribe form** is a client-side demo; careers roles are illustrative; contact uses real `mailto:` / `tel:` patterns.
- **Chip filters** on Work/News/People instead of a filter drawer.
- **Extra routes**: `/search`, `/credits` and the `/info/` policy pages.
