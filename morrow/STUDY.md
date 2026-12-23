# STUDY.md — Warren & Mahoney (wam.studio)

Reference: **Warren & Mahoney Architects**, Auckland / Wellington / Christchurch / Sydney / Melbourne · <https://wam.studio/>
Study date: 22 Dec 2026. Method: REA (`list_browser_targets`, 15 `capture_browser_scenario` runs with console / page-errors events, two evidence bundles exported) + own DOM/computed-style extraction through the same Chrome session over CDP + source captures of 16 routes, the critical inline CSS and the three Astro bundles.
Evidence: `_reference/rea/wam-session.rea.json` (43 records) and `_reference/rea/wam-home-desktop.rea.json` (15 records); `_reference/captures/dom-home-1440.json`; `_reference/source/*.html` (home, work, practice, people, news, perspectives, careers, contact, privacy, supplier-code, search, project + 2 news articles, sitemap), `Layout.IWzKtoaB.css`, `Layout.astro…js`, `page.DmTwxGuA.js`, `inline-critical.css`, `subscribe-modal.html`.
Screenshots compared: `study-shots/` (REA 1440 capture of every route, home scrolled at 1440 from 0 to 12400 px, menu open, mobile 390 hero + scrolled states). The extracted reference is deleted after QA; these notes and shots remain.

---

## 1. Pages and section order

### Home `/` — the blueprint to reproduce (1440 × 900, scrollHeight 13325 px)

| # | Section (top / height px) | Purpose | What sits there |
|---|---|---|---|
| 0 | **Header** (fixed, 64 px, `z-10`) | Persistent nav over everything | Left: small striped block mark + "WARREN AND MAHONEY" wordmark (SVG 294×17, min-width 300 px). Right: search icon link `/search` + burger (3 lines). Background `bg-bg` (white); `pointer-events-none` shell so only the logo/search/burger are clickable. Burger morphs to ✕ when open. |
| 1 | **Hero** `0–900` (`pattern-component … has-image for-transition image-bg`) | Statement over moving colour bars | Full-viewport grid "snake" of coloured vertical bars and horizontal rows (alternating colour blocks, thin white gaps between groups) filling the top area; big video sits inside the letterform-like opening in the middle of the bars (`image-wrap` height animates from 0 → ratio when `.ready`). Bottom-left: `<h1>` **"Everything is possible"** (~92 px / 92 px line-height, weight 400, display grotesk). Bars animate in from `scaleX(0)` / `scaleY(0)` on load. |
| 2 | **Word-strip + intro** `900–1620` (720 px, `px-section lg:min-h-[80vh]`) | Manifesto | Top: a single huge line — **"with"** + a vertical slot cycling the words *Collective · Consciousness · Conversations · Wisdom · Action · Ambition · Culture* (the strip scrolls vertically as you scroll / on a timer, the fixed word "with" stays, a "+" separator). Below (bottom-aligned): a paragraph *"65 years of experience has taught us that nothing great is made alone. Design isn't a process, it's a partnership, and the best way to work is to work together. Together, everything is possible."* — bold editorial lead-in, smaller continuation. |
| 3 | **Project rail** `1620–2821` (`homepage-work-slideshow-container`, 1201 px) | 17 flagship projects | A horizontal Swiper of large 16:9-ish renders (`piece-1`/`piece-2`). Top-left: counter **"1 of 17"** + statement *"Architecture is not what we make. It's what we make possible."* (large, 2 lines) ; bottom-left: underlined link **"View all projects"** → `/work`. Slides advance horizontally with drag / auto; the rail sits over a parallax snake backdrop. Mobile: full-bleed slide, counter + line below. |
| 4 | **Partnership block** `2821–4349` (`snake-parallax-container`, 1528 px) | Two half-screen statements | Sticky/parallax colour snake behind; two stacked statements: **"Nothing great is made alone"** + *"Design isn't a process, it's a partnership, and the best way to work is to work together."* + **"Meet the team"** link → `/people`; then **"Architecture at the intersection"** + *"We design at the intersection of culture, sustainability, and technology. By weaving these threads together our work makes a positive contribution to society's most important challenges."* + **"Our approach"** link → `/practice`. Each sits in a coloured "room" formed by the snake bars. |
| 5 | **Photo feature — news** `4349–5962` (1613 px, `section.snake-parallax-container`) | Hiwa award | Not a pinned card. The section is a spacer gap → a 16:9 photograph sitting in the `.col` grid (wide, 13/14 span), then a huge plain headline *"The University of Auckland's Hiwa Recreation Centre achieves global excellence award at World Architecture Festival"* and a quiet light-grey (`rgb(190,190,190)`) **"Read More"** → news article. Behind the photo's top edge sits the section's bar artwork — forest-green and blue strips and columns on white — which slides in on scroll. No overlay, no caption, no card. |
| 6 | **Photo feature — project** `5962–7486` (1524 px, snake-parallax) | Te Rua / Hēke Rua archives | Indented photograph (`md:ml-col-[3/14]`, 11/14 wide; pink, yellow, maroon, red and orange bars tucked behind its top edge); below it the headline *"Connected to purpose and place - Te Rua Archives New Zealand…"* and grey **"View Project"** → `/work/heke-rua-archives-new-zealand`. |
| 7 | **Photo feature — article** `7486–9036` (1550 px, snake-parallax) | Perspectives | Wide photograph (aqua and pink bars behind its top edge); headline *"It could only be here — In conversation with Jonathan Coote and Tobin Smith"* and grey **"Read More"** → `/news/it-could-only-be-here`. |
| 8 | **Photo feature — guide** `9036–10496` (1461 px, snake-parallax) | Go Zero | Indented photograph (orange, maroon, aqua and yellow bars behind its top edge); headline *"Our 'Go Zero' guide provides a practical roadmap…"* and grey **"Read More"** → `/news/gozero`. |
| 9 | Spacer `pb-[12%]` | breathing room | — |
| 10 | **Subscribe strip** `10667–10880` (213 px, `p-section`) | Mid-page CTA | One oversized line (65 px display): **"Good news in your Inbox"** + **"Subscribe"** — both open the subscribe modal (`data-modal-url="/subscribe/modal"`). |
| 11 | **News grid** `10880–12070` (`snake-parallax-container`, 1190 px) | Latest thinking | Horizontal news cards (Swiper, auto): each = image, title, small meta; 9 cards: RoX · sport & aquatic spaces · Maurice and I · Sarjeant Gallery Purple Pin · One NZ Stadium · academic library · adaptive reuse · Go Zero · community infrastructure. Clicking maps to `/news/<slug>`. |
| 12 | **Accolade line** `12070–12245` | Credibility | Paragraph block: *"Named one of the world's ten most innovative architectural practices by Fast Company."* |
| 13 | **Footer** `12245–13325` (≈1080 px, `snake-parallax-container`) | Social + legal | White surface, huge grey block pattern (rectangles) filling the bottom; top-left label **"Follow"** (grey), then **Instagram**, **LinkedIn**, **"Subscribe for updates"** (text-33, large). Bottom-right: **Privacy Statement** → `/info/privacy` · **Supplier Code of Conduct** → `/info/supplier-code-of-conduct` · **© 2026**. |
| 14 | **Menu overlay** | Full navigation | `header.menu-opened` → white full-screen sheet; desktop: three huge stacked links **Work · Practice · People** (display, ~100 px), a bottom row **News · Perspectives · Careers · Contact**; three preview images; close ✕ top-right; block pattern bottom-left. Mobile: links + bottom row, preview images hidden. |
| 15 | **Curtain** (`.curtain`, fixed inset-0, opacity 0) | Page transition | White cover that fades/slides across route changes (Barba-style `data-module-barba`), matched with the pattern transition classes. |

### Inner routes (structure to mirror)

| Route | Structure |
|---|---|
| `/work` | Hero: two-line `h1` — line 1 black bold **"It's not what we make"**, line 2 grey bold **"It's what we make possible"** over a full-width multi-colour block pattern. Then **Filter** panel: *Collective Work* (Services: Architecture, Interior Design, Landscape Architecture, Masterplanning and Urban Design, Graphic and Wayfinding Design, Digital Design and BIM, Sustainability, Indigenous Design Unit, Visualisation, Modern Methods of Construction) and *Sectors* (Bridges, Civic and Community, Commercial, Education and Research, Health, Homes, Hotels and Hospitality, Multi-Residential, Retail, Sports and Recreation, Student Living, Transport and Infrastructure, Urban Design and Precincts, Workplace). Project cards: large image, one-line description above name (e.g. *"Context, sustainability and refined luxury — a blueprint for modern New Zealand design"* / **Flock Hill Homestead**). 22+ cards. |
| `/work/<slug>` | Project hero image + title, one-line description, facts (location, status, sector, completion), narrative chapters with large images, gallery, related projects, footer. Captured example: `heke-rua-archives-new-zealand`. |
| `/practice` | Hero **"Collective Practice"** (black) / **"Designing with - not for"** (grey) on orange block pattern. Intro paragraph (*"We're a tight-knit collective of 300 creative minds in six core locations across the Pacific…"*), image slider with counter **"1 of 5"**. **Services** heading + intro + 2-column lists **Services / Sectors**. Three pillar blocks **Sustainability / Culture / Technology** each with statement paragraph + pull-quote + image. **Approach** paragraph + two columns **Always** (Open, Curious, Pragmatic, Empathetic, Creative, Proactive, Resourceful, Innovative, Optimistic) and **Never** (Blinkered, Complacent, Dogmatic, Egotistical, Conformist, Defensive, Biased, Rigid, Pessimistic). Stats strip: **Founded 1958 · Locations 7 · Nationalities 26 · Principals 44 · People 350+ · Awards 1000+**. Footer. |
| `/people` | Hero **"Collective Experience"** (black) / **"People make the place"** (grey) on rose block pattern. Intro paragraph. **List / Grid** view toggle + **Filter** (Location: cities; Sectors; Position: Associate, Associate Principal, Consulting Principal, Head of Design, Principal, Senior Associate, Managing Director). People list/grid: name + role + portrait; ~200 entries alphabetical. Footer. |
| `/news` | Filter chips **Awards · News · People · Perspectives · Studio**. Featured row (2 large cards) + dated rows *"December 17, 2026: News"* with title; mid-page **"Good news in your Inbox / Subscribe"** strip; more cards. Footer. |
| `/news/perspectives` | Same filter set (Perspectives active) — long-form thought-leadership list: *"Sven Ollmann: A building, a lifetime of relationships…"*, *"Vajini Pannila: Doing more with less"*, *"The part great universities play in developing great cities"*, *"Building world-class stadiums with Matt Body"*, etc. + subscribe strip. |
| `/news/<slug>` | Article: category + date, large `h1` title, hero image, lead paragraph, body chapters with images and pull-quotes, author card, share, related news, footer. Captured: `hiwa-achieves-global-excellence-award-at-waf`, `it-could-only-be-here`. |
| `/careers` | Hero **"Careers"** (black) / **"Nothing great is made alone"** (grey) on a warm block pattern. Intro paragraph + **"View Current Positions"** link. Image/quote slider with counter **"1 of 5"**. **Join us** block with three sub-blocks: *"We're ambitious for you." / "We'll help you grow." / "We will reward and support you."* each with a paragraph. **"Meet some of the team"** — quote cards (name, role, long quote) carousel (Fabiana Almeida, Tom Locke, Kate Roach, …). Footer. |
| `/contact` | Hero **"Contact"** (black) / **"Pacific design collective"** (grey) on a blue block pattern. **Media** block: *"For media enquiries contact:"* + email (real `mailto:` in ours). **Careers** block: *"For career opportunities please visit our careers page."* link → `/careers`. Footer. |
| `/info/privacy` | Legal: Privacy Statement — headings + paragraphs (what we collect, how we use it, cookies, contact). |
| `/info/supplier-code-of-conduct` | Legal: Supplier Code of Conduct — principles, expectations, reporting. |
| `/search` | Search field + submit; empty state; results list (title, type, link). |
| `/subscribe/modal` | Modal fragment: **"Join our mailing list"** — First Name, Last Name, Email, Organisation, **Subscribe** button; success state **"Thank you"**. |

---

## 2. Layout system

- **Root unit**: `html { font-size: 16px }` (browser default). Type scale in Tailwind-style rem classes: `text-12` (0.75rem), `text-18` (1.125rem), `text-33` (2.06rem), `text-65` (4.06rem); body 20 px. `h1` at 1440 = **92.16 px / 92.16 px** (≈ 5.76rem), weight 400, display face, tracking slightly negative.
- **Header**: fixed, `height 64px`, full width, `px-section`, `z-10`; logo block `min-w-[300px]` from `md`.
- **Section padding**: `px-section` = 40 px each side at ≥ md (≈ 2.5rem), `p-section` = 40 px all round. `--section-spacing` is used by the pattern grid maths.
- **Grid**: 14-column `.row` / `.col` system with fraction spans: `w-col-[3/14]`, `w-col-[5/14]`, `ml-col-[5/14]`, `ml-col-[9/14]`, breakpoint variants `break_2:`, `break_3:`, `break_4:` (≈ 500 / 820 / 1024 / 1366 px ranges). Mobile rows are `is-mobile`.
- **Vertical rhythm**: sections are either `min-h-[80vh]` text bands (720 px), **photo features on `section.snake-parallax-container`** (1461–1613 px each: spacer gap → `.relative` → top spacer of 25 % of the width, 30 % for the partnership block → the photo in its `.col` — 16:9 at ≥ 768 px, 4:5 on phones, wide 13/14 or indented from column 3 at 11/14 → huge headline → quiet grey link), or Swiper rails. Page uses Lenis smooth scroll (`data-module-lenis`), so all scroll-driven motion is transform/opacity based.
- **Pattern ("snake") system** — the visual signature:
  - `.pattern-component` wraps `pattern-header` (collapses from height 0 → `--snake-header-height` when `.ready`), `pattern-snake` (flex-1), `pattern-footer`.
  - `.pattern` is a CSS grid with **aspect-ratio-driven column counts** via media queries: 8 cols (base) → 11 cols (≥500) → 29 cols (≥821, wide) → 23 cols (aspect ≤ 2.5) → 20 (≤ 2.0) → 17 (≤ 1.6) → 14 (≤ 1.4). Row heights `calc((100vw − section-spacing × 2) / N)` with N = 4 / 5.5 / 14.5 / 11.5 / 10 / 8.5 / 7.5.
  - Grid children are **vertical bars** (`.pattern-column` spanning rows 1–4, `col-start-N col-end-M`), **horizontal bars** (`.pattern-row` on row 1 or `pattern-row-bottom` on row 3, `col-start-N col-end-M`), and **thin gap columns** (`.pattern-gap` one column wide, `pattern-gap-top` rows 1–3 / `pattern-gap-bottom` rows 2–4 / `pattern-gap-full` rows 1–4, with a 3-layer wrapper that scales in with delays 0.8 s / 1.8 s).
  - Each segment = `.bg-off` under-layer (opacity 0.1 in splash / 0 normal — the "off" colour) + `.pattern-bg.bg-<colour>` (`data-snake="segment" data-snake-segment="N"`). Bars are hidden per aspect ratio (`col-start-30/28/25` etc. display none) so the composition simplifies on narrow/portrait screens.
  - State animations: `.for-transition` bars `scaleX(0)` (rows) / `scaleY(0)` (columns) with `transform-origin: left/top`; `.ready` → scale 1, transitions `1.4s cubic-bezier(.215,.61,.355,1)`; `pattern-gap>div` `scaleX(1)` from `.05`; segments' inner div `scaleY`. Splash screen uses `.pattern-component.splash .bg-off { --tw-bg-opacity: .1 }`.
  - `data-snake-hover-images`: hovering a segment fades the other bars out (`.pattern-bg` opacity 0) and reveals `[data-snake=hover-image]` (a photo) in that segment — used on service/sector lists.
  - `has-image`: an `.image-wrap` inside the snake whose height animates from 0 → `--snake-ratio-height` at `.ready` (1 s, delay 1.8 s) with the bars behind fading to opacity 0 — this is how the hero's letterform opening carries its film clip. The settled hero itself is flat colour at 1440 (measured `hero-home.html`): the film only plays during the first-load panel.
  - **Feature artwork layer** (inside each `section.snake-parallax-container`): an absolute layer `top-0 z-1 inset-x-0 to-md:hidden` behind the `.col` photo. Its box is 68.4 % of the section width tall and sits on its own measured six-column grid: **inset 1.75 %, column 11.37 %, gutter 5.68 %**; columns run y 5.56 % → 97.37 %; top/bottom strips are 16.53 % tall. Because it is `to-md:hidden`, it disappears below 768 px. The artwork is pure decoration (the reference gives it `aria-hidden`); the section reads fine without it, which is why it is hidden where there is no room for it beside the photo.
- **Colour tokens in the reference**: `bg-bg` white, `bg-off` (grey), accents `bg-salad`, `bg-green`, `bg-red`, `bg-sea`, `bg-brown`, `bg-beige`, `bg-yellow`, `bg-blue`, `bg-crab`, `bg-pink`… Body text black, secondary `text-gray` (≈ #c4c4c4). `--pattern-bg`, `--bg-color`, `--hovered-bg-color`, `--hovered-p-color` custom props are set inline per section by JS for colour-shifting backgrounds.
- **Timing tokens**: `cubic-bezier(.215,.61,.355,1)` (expo-out-ish, the house ease) used for bar/gap/header reveals; `cubic-bezier(.4,0,.2,1)` for fades; durations 0.5–1.4 s. No shadows, no border-radius on images (crisp editorial edges). Buttons are text links with underline / arrow, not pills.
- **Z-index**: header 10 · pattern `z-2` · gaps `z-3` · inner content `z-4` · cursor layer top.

## 3. Palette table (reference)

| Hex | Token / class | Role |
|---|---|---|
| `#FFFFFF` | `bg-bg`, `white` | Page surface, bar "gaps", light text on dark imagery |
| `#000000` | `black` | Primary ink, headlines line 1 |
| `#C4C4C4` ≈ | `text-gray` | Secondary headline line 2, meta, labels |
| `#ECECEC` | `--pattern-bg` default | Pattern backdrop / off segments |
| `#00B2FF`-ish teal-blue | `bg-sea` / `bg-blue` | Bars, sky accents |
| `#E6332A`-ish red | `bg-red` | Bars |
| `#F2C230`-ish yellow | `bg-yellow` | Bars |
| `#F08A3C`-ish orange | `bg-crab` / orange section | Practice hero, bars |
| `#F4A9C0`-ish rose | `bg-pink` | People hero, bars |
| `#7FB069`-ish green, salad | `bg-green`, `bg-salad` | Bars |
| `#8B5E3C`-ish brown | `bg-brown` | Bars |
| `#D9CBB0`-ish beige | `bg-beige` | Bars |

Overall: white canvas + black type + one **full multi-colour spectrum of flat bars** in the pattern, with individual inner pages tinting the pattern toward one dominant hue (orange practice, rose people, blue contact). It reads optimistic and editorial, never dark/moody.

## 4. Typography

- **Reference faces**: `die-grotesk-a` (body, 400/500/600), `die-grotesk-b` (headlines, 400/500/600/700), `die-grotesk-c` (700, accent) — ABC Die Grotesk (commercial, not free). Headlines are large, weight 400 (not bold), tight leading (h1 92 px / 1.0), slightly tight tracking. Body 20 px, line-height ~1.4–1.5. Labels are small (12 px) uppercase-ish or sentence case, grey.
- **Free replacement (Morrow)**: keep the neo-grotesk feel with **Inter Tight** (display + text — a free, tight, geometric-leaning grotesk from Google Fonts, variable weight, OFL) for headlines and **Inter** for body, self-hosted via `next/font/google`. Headline weight 500 (Inter Tight is slightly narrower than Die Grotesk, so bump weight +0.5 step and letter-spacing −0.02em to match optical weight/width). Numbers and counters use tabular figures.
- **Scale (Morrow)**: display-xxl 92/92 (h1 hero) → xl 72/76 → lg 56/60 → md 40/44 → sm 28/32 → xs 22/26; body 20/30, small 16/24, label 12/16 (tracking .04em, uppercase). Mobile h1 = 44/46.

## 5. Motion inventory

| Moment | Motion |
|---|---|
| First load (reference, measured frame by frame) | 1. A grey placeholder hero sits on white. 2. A full-screen deep-blue sheet covers it: brand bar, heading and paragraph top-left. 3. The hero's W-shaped silhouette is **cut out of the blue sheet** — it is not a slide-up lift — and inside those bars an ocean clip plays (`WAM_Reduced_Size_1920_2_*.mp4`, 27 s, muted / playsinline / autoplay / loop), dimmed under a blue tint at first. 4. The tint clears to full colour, the opening text fades, and the video bars sit pale on white. 5. The sheet gives way to the hero's grey placeholder bars. 6. Colour sweeps into the columns from the top, the bottom two-column-wide strips last; `h1` below. Rebuilt in `Preloader.tsx` (blue sheet + SVG mask of the hero's own bar rectangles + a Pexels ocean clip) + `RevealController` + `BarWeave`. |
| Scroll | Lenis smooth scroll; pattern columns in `.snake-parallax-container` parallax at different speeds (translateY) as the section passes the viewport — the "snake" appears to weave. On the four photo features the decorative bar layer behind the photo's top edge slides in as the section enters (full columns rise, top strips come from alternating sides) and is settled by the time the photo reaches the upper third of the screen. No pinning, no sticky media, no overlay cards. |
| Hero word strip | Vertical word slot: the list translates by one line height per tick/scroll step with the fixed "with" + "+" staying put. |
| Project rail | Horizontal Swiper — auto-advance with drag; slides translate with easing; counter "1 of 17" updates. |
| News rail | Horizontal Swiper, auto + drag, edge fade. |
| Card / image hover | Image zooms slightly inside its crop; title underline sweeps; plus/arrow indicators appear. |
| Segment hover (snake with images) | Non-hovered bars fade to 0 (0.6 s), hovered segment swaps to photo (1.0 s, z-1 up). |
| Menu open | White sheet scales/fades in from the header; burger → ✕; big links slide up in a stagger; pattern blocks animate in at the bottom-left; body scroll locked. |
| Route change | Curtain (white panel) sweeps over, Barba-style container swap, new page bars rebuild from scale 0, curtain lifts. |
| Subscribe modal | Sheet rises from bottom / fades with backdrop; focus moved in; close ✕; fields reveal in stagger; success state swaps to "Thank you". |
| Reduced motion | All transforms/parallax/lento off; content appears in final state immediately. |

## 6. Interaction inventory

- **Header**: logo → home; search icon → `/search`; burger toggles the full-screen menu overlay (focus trap, Esc closes, scroll locked, `aria-expanded`).
- **Menu overlay**: 7 links (Work, Practice, People, News, Perspectives, Careers, Contact) + Privacy Statement; preview images on desktop; closes on link click, Esc, ✕.
- **Word strip**: auto-advances; pauses on reduced motion (static word shown).
- **Project rail**: arrow buttons + drag/swipe + keyboard; "View all projects" → `/work`; slides link to project pages.
- **Photo features**: the huge headline and the quiet grey "Read More" / "View Project" link go to the article or project; both turn ink and underline on hover/focus. The artwork behind the photo is decorative and never interactive.
- **Subscribe**: triggers in strip, footer and news grid open the modal (native `<dialog>`-like overlay with focus trap, Esc close, backdrop click close); form validates name/email; success state "Thank you" replaces the form (no backend — client-side confirmation, clearly labelled as such in README).
- **Work filters**: sector chips and service chips filter the project grid client-side; "All" resets.
- **People view**: List / Grid toggle + Location / Sector / Position filters (client-side over the people dataset).
- **News filters**: category chips (All · Awards · News · People · Perspectives · Studio) filter the list.
- **Search**: query field filters the local content index (projects, news, people, pages) and lists results with type labels; empty query shows hints.
- **Contact**: real `mailto:` for media enquiries, `tel:` for the studios, links to `/careers`.
- **Footer**: Instagram → external (rel noopener), LinkedIn → external, Privacy Statement, Supplier Code of Conduct, Subscribe opens modal.

## 7. Responsive behaviour

- Breakpoints observed: ~500 px (`break_2` / `sm`), ~768–820 px (`md` / `break_3`), ~1024 px (`lg` / `break_4`), ~1366 px, plus aspect-ratio media queries driving the pattern's column count.
- **360 / 390**: header = mark + short wordmark + search + burger; hero pattern switches to the 8-col portrait composition (`pb-[120%]`), headline clipped at the bottom of the bars; statement text 32–36 px; rail single slide with counter underneath; the four photo features stack (4:5 photo, headline, link — the bar artwork layer is hidden below 768 px, as on the reference); subscribe strip 40 px; news rail cards ≈ 78vw; footer links stacked, legal bottom-left; menu = full-screen list with bottom row wrapped, no preview images.
- **768**: 11-col pattern; 2-up news cards; row/col fractions re-flow to the `break_2` system.
- **1024**: desktop nav hidden behind burger still (reference keeps burger at all widths — desktop opens the same overlay with huge links); rails show more slides.
- **1440**: 29/23-col pattern depending on aspect; hero 900 px; rail 1200 px; the four photo features 1461–1613 px each; footer ≈ 100vh.
- No horizontal overflow at any width; all marquees/swipers are clipped by `overflow-hidden`.

## 8. Tech observed in the reference

- **Astro v5.17.3** static output, Tailwind utility classes (v3 with arbitrary values), Swiper (slideshows), Lenis smooth scroll, Barba-style page transitions (`data-module-barba`, `.barba-wrapper` / `.barba-container`), custom modules: `snake` (pattern builder + parallax + hover images), `menu`, `modal`, `refetch`, `swiper`, `lenis`.
- Fonts: self-hosted `woff2` ABC Die Grotesk families a/b/c (commercial).
- Media: Strapi uploads behind `wam.studio/strapi/uploads/f_webp,w_1000,h_667,q_80/…` (imgproxy-style transforms), hero video, YouTube embeds on some news.
- SEO: title pattern `"<Page> | Warren and Mahoney"`, meta description, keywords, OG image, `sitemap.xml`, `/favicon/*` (svg, 16/32, android 192, white svg), `site.webmanifest`, Sentry, GTM.

## 9. Why it feels premium — art-direction notes

1. **A system, not a decoration**: the block-pattern ("snake") is generated from a grid with aspect-aware column counts, so the same visual language composes differently on every screen and every section — bars here, an opening for the photo there, thin white gaps always.
2. **Flat colour, no gradients, no shadows**: saturated flat bars against white; the confidence comes from scale (92 px headlines) and restraint (no radii, no borders on images).
3. **Weight-400 display type**: headlines aren't bold — they're big, tight and even, which reads calm and architectural.
4. **Two-line hero titles**: line 1 black, line 2 grey — repeated on every inner page over a tinted pattern; one consistent template = instant brand recognition.
5. **Tall photo features, nothing pinned**: each feature gets roughly 1.5 screens — white space, the bar artwork sliding in behind the photo's top edge, the photo, then a huge plain headline and a grey link. The page never freezes; the colour bars only peek out from behind the photograph.
6. **Generous whitespace between bars and copy**; everything aligned to the 40 px gutter / 14-col row.
7. **Small grey meta** (dates, "1 of 17", "Read More") under huge statements — quiet supporting cast.
8. **Motion is structural**: bars grow, gaps open, images bloom out of the bars; nothing bounces or spins.

## 10. Asset brief (what each slot needs)

All assets for Morrow are new, openly licensed, downloaded and compressed to WebP (plus own SVG/OG art). As built:

- **Brand mark** (header, footer, favicon, OG, menu): own SVG — three equal bars on the same grid as the page artwork, plus `app/icon.svg`, PNG icons and `manifest.ts`.
- **Hero**: flat-colour six-column bar-grid artwork only — no photograph sits in the settled hero. The reference's artwork reads as a "W"; ours is that composition mirrored top-to-bottom so it reads as an "M" for Morrow, and on phones the whole letter is fitted across the width instead of cropped.
- **Opening panel**: brand row, "With ease, with everyone." heading and paragraph on a deep-blue sheet, with the hero's "M" cut out of the sheet; inside the bars one openly licensed ocean clip plays (Pexels, Peter Fowler, "Water Crashing Over The Rocks", re-encoded to 8 s / 1280 px / no audio, ~1.1 MB) under a blue tint that clears before the sheet fades to the closed hero.
- **Project rail (17)** and **Work cards (23)**: modern architecture photographs (campuses, libraries, transit, civic, housing, adaptive reuse, landscapes) from Unsplash, in a landscape crop.
- **Photo features (4)**: a library reading room, a campus beside a lake, a tiled-roof house, a banyan canopy — each with its own colour-bar arrangement tucked behind the photo's top edge.
- **News grid (9)** and **Perspectives**: one photograph per article (buildings, craft, streets, water, landscapes).
- **Practice**: 5 slider images (studio and site life, craft, materials, landscape) + 3 pillar images (climate, culture, technology).
- **People**: monogram tiles — no photographs of real people.
- **Menu previews / art**: the bar-grid pattern, tinted on hover — no photographs.
- **OG image**: generated 1200×630 from inline SVG by `scripts/gen-brand-assets.mjs` — bar-grid artwork on the right, mark + MORROW lockup, headline and studio line on the left.
