# Morrow Architects - concept website

A concept site for **Morrow Architects**, a fictional people-first architecture and urban-design practice with studios in Bengaluru and Hyderabad, working across campuses and libraries, transit and civic space, workplaces, housing and craft.

Built as Project 2 of the portfolio lab: a study of [Warren & Mahoney](https://wam.studio/), rebuilt from scratch with a new identity, palette, type pairing, structure and copy. Nothing is copied from the reference; see `STUDY.md` and `DESIGN.md` for the analysis and decisions, and `CREDITS.md` for every photograph, film clip, typeface and library.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
```

```bash
npm run build && npm run start   # production build, 58 static pages
npm run typecheck                # tsc --noEmit
npm run lint                     # eslint
```

Node 20+ and npm 10+ are required. There is no environment file, database, CMS or API key: every page is static and renders from typed local data. The two Google fonts are downloaded at build time by `next/font`, so the first build needs network access; the finished site serves them itself.

## What is in here

- **Stack** - Next.js 16 App Router, React 19, TypeScript (strict), CSS Modules, GSAP + Lenis. No Tailwind, no CSS-in-JS, no WebGL or 3D libraries.
- **Content** - typed modules in `lib/data/` (`site`, `projects`, `people`, `news`, `practice`, `careers`, `credits`): 23 projects, 15 news items (including 3 Perspectives essays), 38 colleagues, 3 practice pillars (Climate, Culture, Technology) with a 5-image studio slider, 5 illustrative roles, 66 photo credits and one film credit. All of it is original writing set in India.
- **Routes** - `/`, `/work`, `/work/[slug]` (23), `/practice`, `/people`, `/news`, `/news/perspectives`, `/news/[slug]` (15), `/careers`, `/contact`, `/info/privacy`, `/info/supplier-code-of-conduct`, `/credits`, `/search`, plus `sitemap.xml`, `robots.txt`, `manifest.webmanifest` and a themed 404.
- **Shell** - fixed header (three-bar mark + MORROW wordmark, search, menu toggle), full-screen white menu overlay with oversized Work/Practice/People links, the small News · Perspectives · Careers · Contact row and the bar-grid pattern that tints on hover, native `<dialog>` subscribe form, ink footer with the bar-grid skyline, legal links and the two studios, and a full-screen blue opening panel played once per browser session: the hero's "M" is cut out of the blue sheet, an ocean clip plays inside those bars (dimmed blue, then clear), the opening words leave, the sheet fades to the closed hero and only then do the hero bars fill with colour.
- **Home page** - six-column bar-grid hero, the reference's artwork mirrored top-to-bottom so it reads as an "M" (and fitted whole across a phone screen), that fills from grey placeholders with flat colour after the opening panel; `h1` beneath it, cycling "with ___" word band and studio statement, featured project rail, partnership block (art left, two statements right), four snake-parallax photo features (colour bars tucked behind the photo's top edge and scrubbed on scroll, huge plain headline, quiet grey "Read More" / "View Project" link), subscribe strip, news rail, closing accolade.
- **Inner pages** - two-line page hero over a full-bleed tone panel with light bars cut into it (Practice orange, People pink, Careers blue; Work and Contact on white with the multi-colour grid); Work explorer with service and sector chips; People directory with list/grid views and studio filters; Practice page with a studio slider, the three pillars and the practice's approach; News explorer with category chips; article template with full-bleed image and in-page contents; site search over 89 indexed entries; credits grid. No index numbers or eyebrow labels.
- **Fonts** - Inter Tight 500/600 (display) and Inter 400/500/600 (body) via `next/font/google`.
- **Images and film** - 66 WebP files in `public/images/` (1600 px on the long edge), all from Unsplash under the Unsplash License, with photographer and source recorded in `lib/data/credits.ts`, `/credits` and `CREDITS.md`; alt text in the data describes the actual photo. One 8-second ocean clip, `public/media/hero-waves.mp4` (~1.1 MB, no audio) with a poster frame, by Peter Fowler from Pexels under the Pexels License; it plays only inside the opening panel's "M" bars and is credited in the same three places.
- **Brand** - the three-bar mark and MORROW wordmark (`components/Logo.tsx`, `app/icon.svg`), the bar-grid pattern (`components/BarWeave.tsx`), and the Open Graph card and raster icons generated from inline SVG by `scripts/gen-brand-assets.mjs`.

## Accessibility and behaviour

- Every page is readable without JavaScript. The bar weaves, reveals, rails and slider are only "closed" while JS is running (`html.js`); without it everything renders in its open, static state and the Work index lists all 23 projects. The opening panel (and its clip) is never rendered without JavaScript, so no video is requested. The subscribe buttons are replaced by plain `mailto:` links and search shows a note with direct links.
- One `h1` per page, ordered headings, alt text on every meaningful image (decorative weaves, monogram tiles and credits thumbnails use empty alt), real `mailto:` and `tel:` links, visible focus rings, skip link.
- The menu overlay and subscribe dialog trap focus, close on Escape and return focus to the control that opened them; the overlay is made `inert` when closed and the toggle exposes `aria-expanded`.
- Filters, view switches and chips are real buttons with `aria-pressed`; result counts are announced through `role="status"`. Filtered result cards never carry scroll-reveal classes, so nothing can be hidden while filtering.
- The Practice slider and project rail are keyboard-operable (arrow keys, buttons with labels) and report "n of m" positions.
- `prefers-reduced-motion: reduce` skips the opening panel (so the clip never loads), opens every weave and reveal immediately, settles the snake-feature bars in place, turns off smooth scrolling, parallax and feature scrubbing, stops the word cycle on a single word and stops the slider auto-advance.
- The palette and its greys were checked for contrast against white and ink (table in `DESIGN.md` section 2); muted text is 6.2:1 on white and the intro panel's white text is 5.9:1 on blue.

## Simulated or illustrative features

- **Subscribe form** - a native `<dialog>` with name and email fields. Submitting shows a "Thank you" state and nothing leaves the browser; the confirmation says so. Without JavaScript the button is replaced by a `mailto:` link.
- **Careers** - the five open roles are illustrative, not real vacancies. "Apply" opens the visitor's mail app addressed to `careers@morrowarchitects.in`.
- **People** - the 38 colleagues are invented and appear as monogram tiles; no photographs of people are used.
- **Projects, news, essays and figures** - the 23 projects, 15 news items and all dates, numbers and awards are illustrative. The photographs are real, openly licensed images used as illustration; they do not depict work of a real practice or the places named in the copy.
- **Search** - runs entirely in the browser over an index built at build time (projects, news, people and pages). The query is mirrored to `?q=` so a search can be shared or reloaded.
- **Social links** - Instagram and LinkedIn point at the network home pages, since the practice does not exist.
- **Site origin is a placeholder** - `SITE_ORIGIN` in `lib/data/site.ts` is `https://morrowarchitects.example`; change it to the deployment origin before publishing so canonical, Open Graph, sitemap and robots URLs resolve.

## Deviations from the reference, on purpose

- **Stack.** The reference is built with Astro, Tailwind, Swiper and Barba; this concept uses Next.js App Router, CSS Modules and its own GSAP rails and transitions, as briefed. The experience is the same, the implementation is not.
- **Typeface.** ABC Die Grotesk is a commercial licence and is not used; Inter Tight and Inter (both SIL OFL) carry the same tight, neutral grotesque voice.
- **Palette and artwork.** The reference's white ground, black type and flat saturated bar grid are kept: the same measured column/gutter/row proportions, rebuilt as ten named swatches (blue, red, maroon, orange, yellow, pink, aqua, sage, forest) with original compositions. The hero artwork is the reference's six-column composition mirrored top-to-bottom so it reads as an "M" for Morrow instead of a "W", and on phones the whole letter is fitted to the width where the reference crops its composition to a corner.
- **Opening film clip.** The reference's opening panel plays its own ocean footage inside the hero letterform. Ours plays an openly licensed Pexels clip ("Water Crashing Over The Rocks" by Peter Fowler), masked by Morrow's own hero bar rectangles, so the effect is the same without reusing the reference's film.
- **Menu and people.** Menu previews are the bar-grid pattern (tinted on hover) and people tiles use monograms instead of staff portraits, which avoids any question about photographing real colleagues.
- **Labels.** Numbered eyebrows and kickers are dropped site-wide; headings and the huge display type carry the hierarchy.
- **Chip filters, not a drawer.** Work, News and People filter with inline chip groups rather than a filter drawer: the same function with simpler, keyboard-friendly controls.
- **Three extra routes.** `/search` (an own search page), `/credits` (photo and film credits) and the two `/info/` policy pages sit alongside the reference's Privacy Statement and Supplier Code of Conduct links, which are real pages here.
- **Archive size.** 23 projects, 15 news items (3 of them Perspectives essays) and 38 people are enough to exercise every template, filter and rail without padding the site with thin pages. The home page keeps the reference's section count (hero, word band, project rail, partnership, four snake-parallax features, subscribe, news rail, accolade).

## Project structure

```
app/            routes, layout, global CSS, icons, manifest, sitemap, robots, 404
components/     shell, overlays, home sections, inner-page primitives, search
lib/data/       typed content (site, projects, people, news, practice, careers, credits)
lib/            metadata, alt text, Lenis store, scroll lock, reduced-motion, focus-trap and rail hooks
public/images/  66 WebP photographs
public/media/   hero-waves.mp4 + hero-waves.jpg (opening-panel clip and poster)
scripts/        gen-brand-assets.mjs (OG card and raster icons from inline SVG)
study-shots/    reference study captures and build QA screenshots (not shipped)
```

`STUDY.md` records the reference analysis, `DESIGN.md` the brand, palette, type, motion and build plan, and `CREDITS.md` every asset and licence.
