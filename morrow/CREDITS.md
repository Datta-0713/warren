# CREDITS - Morrow Architects

Concept website built from a study of **Warren & Mahoney** (https://wam.studio/). The reference was studied for its information architecture, layout rhythm, starting sequence and interaction patterns only; the identity, copy, data and every asset here are original or openly licensed.

## Reference study

- **Reference:** Warren & Mahoney - https://wam.studio/
- **What was studied:** the white-ground flat bar-grid artwork (six equal columns, equal gutters, shared row lines, two-column-wide strips behind the columns), the first-load sequence (a full-screen deep-blue sheet with the opening words and the hero letterform cut out of it, an ocean clip playing inside those bars, then the sheet clearing and the hero columns filling from grey placeholders), the home-page order (hero artwork with the headline beneath, cycling "with ___" statement band, project rail, partnership block, four snake-parallax photo features — colour bars tucked behind the photo's top edge, a huge plain headline below, a quiet grey link — subscribe strip, news rail, closing accolade), the full-screen menu with oversized Work / Practice / People links and a small secondary row, the two-line inner-page titles on full-bleed tone panels, the subscribe dialog, the project and article templates, the careers, people and contact blocks, the footer with its colour-bar skyline and legal links, and the smooth-scroll and reveal behaviour.
- **What is original:** the Morrow Architects name, story and copy, the three-bar mark and MORROW wordmark, the Inter Tight + Inter pairing, the TypeScript data, the bar-grid compositions in `components/BarWeave.tsx` (row stops, swatch assignments, the page, panel, band, pair and footer layouts, and the home hero mirrored top-to-bottom so the reference's "W" reads as an "M" for Morrow), the opening panel that reuses the hero's own geometry as an SVG mask (the reference's own clip is not copied), the `SnakeFeature` bar arrangements in `components/SnakeFeature.tsx`, the monogram tiles, icons, the Open Graph card, and the photography and video selection.

## Typefaces

| Face | Weights | Licence | Source |
|---|---|---|---|
| Inter Tight | 500, 600 (display) | SIL Open Font License 1.1 | Google Fonts - https://fonts.google.com/specimen/Inter+Tight |
| Inter | 400, 500, 600 (body) | SIL Open Font License 1.1 | Google Fonts - https://fonts.google.com/specimen/Inter |

Both are loaded with `next/font/google`, which downloads the WOFF2 files at build time and serves them from the site itself; the finished site makes no request to Google. The reference's own typeface (ABC Die Grotesk) is a commercial licence and is not used.

## Photography

66 photographs, all from [Unsplash](https://unsplash.com/) under the [Unsplash License](https://unsplash.com/license) (free to use, no attribution required - credited here with thanks). Each file was downloaded at 1600&nbsp;px on the long edge, stamped `q=85` by the Unsplash CDN, then re-encoded to WebP at quality 80; no crops, filters or retouching were applied. Photographers are credited by name as shown on Unsplash.

The projects, news and places named in the copy are imagined; the photographs are real images used as illustration and do not depict the work of a real practice. Alt text describes what each photograph shows.

| File on site | Unsplash title | Photographer | Licence | Photo page |
|---|---|---|---|---|
| `hero-campus.webp` | a set of stairs leading to a building | zihao0310 | Unsplash License | https://unsplash.com/photos/a-set-of-stairs-leading-to-a-building-PjRdGQzAGC8 |
| `library-ext.webp` | A brick library building with large windows framed by green trees | naturalist_boat | Unsplash License | https://unsplash.com/photos/brick-library-building-with-windows-C_UVOYPnAJ0 |
| `library-int.webp` | Grand library interior with many bookshelves and arched windows | mdbeckwith | Unsplash License | https://unsplash.com/photos/grand-library-interior-with-many-bookshelves-and-arched-windows-kJl-ZtcO5Lc |
| `reading-room.webp` | Ornate library with wooden tables and chairs | mdbeckwith | Unsplash License | https://unsplash.com/photos/ornate-library-with-wooden-tables-and-chairs-EyF0iLIzLW0 |
| `campus-lib.webp` | Modern concrete building with balconies and trees | xiaoxxww | Unsplash License | https://unsplash.com/photos/modern-concrete-building-with-balconies-and-trees--6zUtwBF_20 |
| `academic-block.webp` | Modern building facade with reflective glass panels | sgao | Unsplash License | https://unsplash.com/photos/modern-building-facade-with-reflective-glass-panels-edqArvm5kxU |
| `hostel-block.webp` | a tall building with lots of windows and trees in front of it | benjaminelliott | Unsplash License | https://unsplash.com/photos/a-tall-building-with-lots-of-windows-and-trees-in-front-of-it-JTkxk5AfsGk |
| `thejas-campus.webp` | University buildings are reflected in the water | zoshuacolah | Unsplash License | https://unsplash.com/photos/university-buildings-are-reflected-in-the-water-SMOJPpQUEnE |
| `thejas-building.webp` | landscape photography of gray concrete building | heysupersimi | Unsplash License | https://unsplash.com/photos/landscape-photography-of-gray-concrete-building-XK0faa4_mCQ |
| `iim-a.webp` | Modern brick building facade with repeating window patterns | exoloomx | Unsplash License | https://unsplash.com/photos/modern-brick-building-facade-with-repeating-window-patterns-UB3OnMyaFuc |
| `hyd-metro.webp` | a train station with a train on the tracks | hamburgmeinefreundin | Unsplash License | https://unsplash.com/photos/a-train-station-with-a-train-on-the-tracks-xYWadxuqS5o |
| `hyd-metro-b.webp` | A London Underground train at a platform with a digital arrival sign | joeldevriend | Unsplash License | https://unsplash.com/photos/london-underground-train-at-station-platform-qZ6if8WXl7E |
| `blr-metro.webp` | Black and white elevated train on curved track with overpasses | cam_ballard | Unsplash License | https://unsplash.com/photos/black-and-white-elevated-train-on-curved-track-with-overpasses-EhKNbU1E52g |
| `blr-metro-b.webp` | A metro train traveling on an elevated concrete track above a dense city street | perksofdcity | Unsplash License | https://unsplash.com/photos/metro-train-on-elevated-city-track-y5_mlrro9-I |
| `metro-cubbon.webp` | Orange subway station interior with stairs and signs | caipod | Unsplash License | https://unsplash.com/photos/orange-subway-station-interior-with-stairs-and-signs-Rz9KzyIh88c |
| `airport.webp` | Modern airport terminal with illuminated ceiling design | eprouzet | Unsplash License | https://unsplash.com/photos/modern-airport-terminal-with-illuminated-ceiling-design-NOBWh4g7ggM |
| `airport-b.webp` | Modern airport terminal interior with people walking and bright lights | ep_petrus | Unsplash License | https://unsplash.com/photos/modern-airport-terminal-interior-with-people-walking-and-bright-lights-sfmbSDq6F9Y |
| `kala-academy.webp` | landscape photography of gray concrete building | heysupersimi | Unsplash License | https://unsplash.com/photos/landscape-photography-of-gray-concrete-building-XK0faa4_mCQ |
| `kala-academy-b.webp` | Modern brutalist building with geometric facade details | insolitus | Unsplash License | https://unsplash.com/photos/modern-brutalist-building-with-geometric-facade-details-L1pwryldshI |
| `bharat-bhavan.webp` | Empty modern art gallery with concrete floors and white walls | justmejuliee | Unsplash License | https://unsplash.com/photos/empty-modern-art-gallery-with-concrete-floors-and-white-walls-_KHZjL-92UM |
| `assembly.webp` | Modernist building with water reflection under a cloudy sky | justmejuliee | Unsplash License | https://unsplash.com/photos/modernist-building-with-water-reflection-under-a-cloudy-sky-0iRxzw_S6ZE |
| `chandigarh-museum.webp` | Modern museum building with curved glass roof | lii_raw | Unsplash License | https://unsplash.com/photos/modern-museum-building-with-curved-glass-roof-LYiRyJDxMLc |
| `hampi.webp` | Carved stone pillars supporting a heavy roof in an ancient temple structure | suhashanjar | Unsplash License | https://unsplash.com/photos/stone-pillars-in-ancient-temple--UuPodA_sR8 |
| `hampi-ornaments.webp` | A stone relief carving of a figure with an ornate headdress in a niche | suhashanjar | Unsplash License | https://unsplash.com/photos/stone-relief-carving-of-figure-MBEAfACknMY |
| `vidhana.webp` | Ancient dome structure with ornate stonework and weathered facade | zoshuacolah | Unsplash License | https://unsplash.com/photos/ancient-dome-structure-with-ornate-stonework-and-weathered-facade-uh0NS01BeU4 |
| `vidhana-b.webp` | Ornate building illuminated at night with cars passing | novaframes | Unsplash License | https://unsplash.com/photos/ornate-building-illuminated-at-night-with-cars-passing-caeUqJ4_cow |
| `rani-ki-vav.webp` | The geometric stone steps of Chand Baori stepwell in Rajasthan, India | mmmartin | Unsplash License | https://unsplash.com/photos/chand-baori-stone-stepwell-in-rajasthan-VHzWuTFvCcQ |
| `rani-ki-vav-b.webp` | Ancient stone stepwell with a clear pool of water | lensfables | Unsplash License | https://unsplash.com/photos/ancient-stone-stepwell-with-a-clear-pool-of-water-HBQ4gBW4qz8 |
| `jantar.webp` | Ancient stone observatory building with stairs and grass | lukearam | Unsplash License | https://unsplash.com/photos/ancient-stone-observatory-building-with-stairs-and-grass-c7_urbZ8w-A |
| `jaali.webp` | Intricate marble jali screen with geometric patterns backlit by bright daylight | iaamsiddharth | Unsplash License | https://unsplash.com/photos/intricate-marble-jali-screen-with-patterns-hv5k08g6Slk |
| `golconda.webp` | The stone ruins of Tughlaqabad Fort in Delhi with green vegetation and a distant city skyline | zoshuacolah | Unsplash License | https://unsplash.com/photos/stone-ruins-of-tughlaqabad-fort-in-delhi-1B37d3HDAqk |
| `golconda-b.webp` | People walking through a stone archway at the historic Daulatabad Fort in Maharashtra | zoshuacolah | Unsplash License | https://unsplash.com/photos/people-walking-through-daulatabad-fort-gateway-A41HGdDLeUw |
| `hussain-sagar.webp` | City skyline across the water at sunset | dannyshives | Unsplash License | https://unsplash.com/photos/city-skyline-across-the-water-at-sunset-HNaDx7K1Eew |
| `hussain-buddha.webp` | A large stone Buddha statue sitting on a circular platform in the middle of a lake | iamwanderingkhan | Unsplash License | https://unsplash.com/photos/stone-buddha-statue-on-lake-2kzW3pya8UM |
| `charminar.webp` | The Charminar monument with four ornate minarets against a cloudy sky in Hyderabad | mrcoolhitman | Unsplash License | https://unsplash.com/photos/charminar-monument-in-hyderabad-hpiF_RVROwc |
| `ashram.webp` | Historic thatched-roof house with white walls and green lawn | buduczki | Unsplash License | https://unsplash.com/photos/historic-thatched-roof-house-with-white-walls-and-green-lawn-5EsfRpw9iSY |
| `ashram-b.webp` | black and gray 2-storey house | flovayn | Unsplash License | https://unsplash.com/photos/black-and-gray-2-storey-house-awBsXJlakXk |
| `patwon.webp` | Ornate sandstone building with intricate carvings under blue sky | armastus | Unsplash License | https://unsplash.com/photos/ornate-sandstone-building-with-intricate-carvings-under-blue-sky-9CH8eyqlYgE |
| `khazanchi.webp` | an old building with a stone wall in front of it | vikramudaipur | Unsplash License | https://unsplash.com/photos/an-old-building-with-a-stone-wall-in-front-of-it-zGHL-8P3OZM |
| `courtyard.webp` | An ancient stone temple courtyard with a colonnade and a person in pink | suhashanjar | Unsplash License | https://unsplash.com/photos/stone-temple-courtyard-with-colonnade-coByLsvNHvw |
| `banyan.webp` | a very large tree with very long roots | simonedna | Unsplash License | https://unsplash.com/photos/a-very-large-tree-with-very-long-roots-rnNt1y4kMiE |
| `solar.webp` | Modern building exterior with many windows and solar panels | ledc | Unsplash License | https://unsplash.com/photos/modern-building-exterior-with-many-windows-and-solar-panels-7jBRloLPGt4 |
| `stadium.webp` | Empty cricket stadium with blue seats and green field | zoshuacolah | Unsplash License | https://unsplash.com/photos/empty-cricket-stadium-with-blue-seats-and-green-field-C9DZFvVu1jg |
| `stadium-b.webp` | Modern stadium architecture against a twilight sky | jasont378 | Unsplash License | https://unsplash.com/photos/modern-stadium-architecture-against-a-twilight-sky-QuT1R8FbQCw |
| `sea-link.webp` | Modern cable-stayed bridge spans blue water with distant mountains | mis_hik | Unsplash License | https://unsplash.com/photos/modern-cable-stayed-bridge-spans-blue-water-with-distant-mountains-WIPXtMBzaSM |
| `weaver.webp` | A man with a mustache weaving a patterned textile on a wooden loom | apek20 | Unsplash License | https://unsplash.com/photos/man-weaving-textile-on-wooden-loom-BaoQqcXusxE |
| `weaver-b.webp` | A person weaving orange fabric on a traditional wooden loom with colorful threads | soham1991 | Unsplash License | https://unsplash.com/photos/person-weaving-orange-fabric-on-loom-9ULY3BnMCWI |
| `stone-carver.webp` | A man carves stone in an outdoor setting | wietsej | Unsplash License | https://unsplash.com/photos/a-man-carves-stone-in-an-outdoor-setting-9CjUvDCTpJk |
| `pottery.webp` | Hands shaping clay on a pottery wheel | tuan0_12 | Unsplash License | https://unsplash.com/photos/hands-shaping-clay-on-a-pottery-wheel-_fxvuMucGDs |
| `bamboo.webp` | a pile of bamboo baskets sitting on top of a street | gurthb | Unsplash License | https://unsplash.com/photos/a-pile-of-bamboo-baskets-sitting-on-top-of-a-street-5sijKMXOXQ4 |
| `terracotta.webp` | Row of small clay pots and artwork in window | yasinonus | Unsplash License | https://unsplash.com/photos/row-of-small-clay-pots-and-artwork-in-window-_YGE01gq7Aw |
| `school-kids.webp` | a group of young children sitting in a classroom | swastikarora | Unsplash License | https://unsplash.com/photos/a-group-of-young-children-sitting-in-a-classroom-nFx5TuNxz64 |
| `classroom.webp` | Empty classroom with desks and chairs by windows | yanahd | Unsplash License | https://unsplash.com/photos/empty-classroom-with-desks-and-chairs-by-windows-rkH8YVmjQ4w |
| `campus-idukki.webp` | A green campus with buildings and a mountain in the background | zihao_wang | Unsplash License | https://unsplash.com/photos/a-green-campus-with-buildings-and-a-mountain-in-the-background-yN9j3oyBXRE |
| `campus-delhi.webp` | University College building with stone towers and arched windows in Toronto | bellevasiliki | Unsplash License | https://unsplash.com/photos/university-college-building-in-toronto-aAZCHoUUOUY |
| `tiled-roof.webp` | Traditional tiled roofs on old buildings withering vines | starsang | Unsplash License | https://unsplash.com/photos/traditional-tiled-roofs-on-old-buildings-withering-vines-kVu8OjzrhTc |
| `tiled-roof-b.webp` | Red-roofed village houses blend into a lush, mountainous landscape | almahphotos | Unsplash License | https://unsplash.com/photos/red-roofed-village-houses-blend-into-a-lush-mountainous-landscape-kAUjbeqvNAA |
| `lake.webp` | Fountains spray water in a lake with trees and buildings | seandogjani | Unsplash License | https://unsplash.com/photos/fountains-spray-water-in-a-lake-with-trees-and-buildings-IyaY4rxLAig |
| `lake-b.webp` | silhouette of trees and body of water in sunrise background | agregoire | Unsplash License | https://unsplash.com/photos/silhouette-of-trees-and-body-of-water-in-sunrise-background-w-EAWnIgoM0 |
| `monsoon.webp` | person walking on street and holding umbrella while raining with vehicle nearby | osmanrana | Unsplash License | https://unsplash.com/photos/person-walking-on-street-and-holding-umbrella-while-raining-with-vehicle-nearby-GXEZuWo5m4I |
| `workers.webp` | Construction worker inspects rebar on a building site | trfotos | Unsplash License | https://unsplash.com/photos/construction-worker-inspects-rebar-on-a-building-site-dSjrv4w1g1Q |
| `workers-b.webp` | a group of construction workers working on a construction site | sfkopstein | Unsplash License | https://unsplash.com/photos/a-group-of-construction-workers-working-on-a-construction-site-YoQjyA44DL4 |
| `bus-station.webp` | Modern bus station with a parked bus and waiting passengers | fonsheijnsbroek_amsterdam_photos | Unsplash License | https://unsplash.com/photos/modern-bus-station-with-a-parked-bus-and-waiting-passengers-ZkHSIl_0Oek |
| `rail-station.webp` | Empty train station platform with tracks and overhead structure | kaciwwicak | Unsplash License | https://unsplash.com/photos/empty-train-station-platform-with-tracks-and-overhead-structure-tr3NsNf7e7o |
| `hospital.webp` | Modern hospital building with large windows and tall windows | ledc | Unsplash License | https://unsplash.com/photos/modern-hospital-building-with-large-windows-and-tall-windows-RYGYueour3Q |
| `library-kannur.webp` | a building with a sign that reads public library | chris_robert | Unsplash License | https://unsplash.com/photos/a-building-with-a-sign-that-reads-public-library-E933tEDII1k |

## Moving image

One clip, played inside the "M" bars of the opening panel on a visitor's first load (and never autoplayed for `prefers-reduced-motion`).

| File on site | Clip | Videographer | Licence | Source |
|---|---|---|---|---|
| `public/media/hero-waves.mp4` + poster `public/media/hero-waves.jpg` | "Water Crashing Over The Rocks" (ocean waves breaking over dark rocks at low sun) | Peter Fowler | Pexels License (free to use, no attribution required — credited with thanks) | https://www.pexels.com/video/water-crashing-over-the-rocks-1093662/ |

- **Licence:** Pexels License — https://www.pexels.com/license/ (free for commercial and non-commercial use; attribution not required; not sold unaltered).
- **Changes made:** the original 1920×1080 clip (`https://videos.pexels.com/video-files/1093662/1093662-hd_1920_1080_30fps.mp4`, 8 s) was resized to 1280 px wide, re-encoded to H.264 (CRF 31, yuv420p, faststart) and stripped of its audio track with `ffmpeg`; the poster is a frame from the clip at 2.4 s, saved as JPEG. No other edits. Total weight about 1.2 MB.
- **Where it is used:** `components/Preloader.tsx` — `<video muted loop playsInline autoPlay preload="auto" poster="/media/hero-waves.jpg">`. It does not appear on inner pages, in the menu, or anywhere without JavaScript.

## Libraries

| Library | Version | Licence | Use |
|---|---|---|---|
| Next.js | 16.5.3 | MIT | App Router framework, static generation, image optimisation, metadata |
| React / React DOM | 19.3.1 | MIT | UI runtime |
| GSAP (+ ScrollTrigger) | 3.15.1 | GreenSock standard "no charge" licence (free for this use) | Intro panel timeline, snake-feature scrub, reveal timers, rail animation, and the ticker that drives Lenis |
| Lenis | 1.3.32 | MIT | Inertial smooth scrolling on pointer devices (disabled under reduced motion) |
| sharp | 0.35.6 | Apache-2.0 | Development only: brand raster generation and image processing (never shipped to the browser) |

## Original artwork

- **Brand mark** - three equal bars on a 20×20 grid (`components/Logo.tsx`, `app/icon.svg`), the raster icons `app/icon.png`, `app/apple-icon.png`, `public/favicon.png`, `public/icon-192.png`, `public/icon-512.png`, and the Open Graph card `public/og.png`. Raster versions are generated from inline SVG by `scripts/gen-brand-assets.mjs`.
- **Bar-grid pattern** - Morrow's own compositions in `components/BarWeave.tsx` (hero, page, panel, band, pair and footer layouts on a measured column grid) with the weave rules in `app/globals.css`; the home hero is the reference's six-column artwork mirrored top-to-bottom so it reads as an "M". The four snake-parallax feature arrangements live in `components/SnakeFeature.tsx` and are painted from the same swatches.
- **Monogram tiles** - the 38 colleagues on /people and article bylines appear as initials set in the site typeface; no photographs of people are used.
- **Icons** - the interface icon set in `components/Icons.tsx` was drawn for this concept.

## Study material (not shipped)

`STUDY.md`, `DESIGN.md` and `study-shots/` (reference screenshots and build QA screenshots) document the study and quality checks. They are not part of the built site. Reference screenshots are of Warren & Mahoney's site and belong to its owners; they are kept only as private study notes.
