// Generates Morrow brand raster assets from inline SVG:
//   public/og.png            1200×630  Open Graph / social card
//   app/apple-icon.png       180×180   touch icon
//   public/icon-512.png      512×512   PWA / manifest icon
// Run: node scripts/gen-brand-assets.mjs
import { mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

const INK = "#101214";
const PAPER = "#FFFFFF";
const BLUE = "#16679E";
const RED = "#EE1D23";
const MAROON = "#5C2B2B";
const ORANGE = "#DE6B1E";
const YELLOW = "#F6CE2B";
const PINK = "#E27D8F";
const AQUA = "#0FB1C4";
const SAGE = "#84B08D";
const FOREST = "#2F5A2F";
const MUTED = "#5B6167";

/** The Morrow mark: three equal bars, drawn in a w × h box. */
function threeBars(x, y, w, h, fill) {
  const gap = w * 0.18;
  const bw = (w - gap * 2) / 3;
  return `<g fill="${fill}">
    <rect x="${x}" y="${y}" width="${bw}" height="${h}"/>
    <rect x="${x + bw + gap}" y="${y}" width="${bw}" height="${h}"/>
    <rect x="${x + (bw + gap) * 2}" y="${y}" width="${bw}" height="${h}"/>
  </g>`;
}

function ogSvg() {
  // The hero bar-grid, repeated on the right of the card on its own 6-column grid.
  const gx = 760;
  const gy = 64;
  const gh = 502;
  const col = 52;
  const gap = 38;
  const x = (c) => gx + c * (col + gap) + 4;
  const y = (p) => gy + (gh * p) / 100;
  const rows = [0, 20.4, 79.1, 100];
  const block = (c, span, r0, r1, fill) =>
    `<rect x="${x(c)}" y="${y(rows[r0])}" width="${span * col + (span - 1) * gap}" height="${y(rows[r1]) - y(rows[r0])}" fill="${fill}"/>`;
  const art = [
    block(0, 2, 2, 3, FOREST),
    block(1, 2, 0, 1, AQUA),
    block(2, 2, 2, 3, ORANGE),
    block(0, 1, 0, 2, SAGE),
    block(1, 1, 1, 3, RED),
    block(2, 1, 1, 2, MAROON),
    block(3, 1, 0, 2, YELLOW),
    block(4, 1, 0, 1, PINK),
    block(4, 1, 1, 3, BLUE),
    block(5, 1, 0, 3, MAROON),
  ].join("\n  ");

  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="${PAPER}"/>
  <!-- bar artwork, right -->
  ${art}
  <!-- brand lockup -->
  ${threeBars(72, 66, 44, 34, INK)}
  <text x="130" y="96" font-family="Segoe UI, Helvetica Neue, Arial, sans-serif" font-size="40" font-weight="700" letter-spacing="9" fill="${INK}">MORROW</text>
  <text x="132" y="122" font-family="Segoe UI, Helvetica Neue, Arial, sans-serif" font-size="15" font-weight="500" fill="${MUTED}">Architects</text>
  <!-- headline -->
  <text x="68" y="326" font-family="Segoe UI, Helvetica Neue, Arial, sans-serif" font-size="86" font-weight="600" letter-spacing="-3" fill="${INK}">Buildings for</text>
  <text x="68" y="414" font-family="Segoe UI, Helvetica Neue, Arial, sans-serif" font-size="86" font-weight="600" letter-spacing="-3" fill="${INK}">everyday life.</text>
  <text x="72" y="520" font-family="Segoe UI, Helvetica Neue, Arial, sans-serif" font-size="22" font-weight="400" fill="${MUTED}">People-first architecture &amp; urban design</text>
  <text x="72" y="552" font-family="Segoe UI, Helvetica Neue, Arial, sans-serif" font-size="18" font-weight="400" fill="${MUTED}">Bengaluru · Hyderabad · Concept website</text>
</svg>`;
}

function iconSvg(rounded) {
  const bg = rounded
    ? `<rect x="0" y="0" width="180" height="180" rx="38" fill="${INK}"/>`
    : `<rect width="512" height="512" fill="${INK}"/>`;
  const size = rounded ? 180 : 512;
  const inset = Math.round(size * 0.27);
  const markW = size - inset * 2;
  const markH = Math.round(markW * 0.8);
  const top = Math.round((size - markH) / 2);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
  ${bg}
  ${threeBars(inset, top, markW, markH, PAPER)}
</svg>`;
}

function iconMarkSvg() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="32" height="32">
  <rect width="32" height="32" rx="6" fill="${INK}"/>
  ${threeBars(8, 9.5, 16, 13, PAPER)}
</svg>`;
}

mkdirSync(join(root, "public"), { recursive: true });
mkdirSync(join(root, "app"), { recursive: true });

await sharp(Buffer.from(ogSvg())).png({ compressionLevel: 9 }).toFile(join(root, "public", "og.png"));
await sharp(Buffer.from(iconSvg(true))).png({ compressionLevel: 9 }).toFile(join(root, "app", "apple-icon.png"));
await sharp(Buffer.from(iconSvg(false))).resize(512, 512).png({ compressionLevel: 9 }).toFile(join(root, "public", "icon-512.png"));
await sharp(Buffer.from(iconSvg(false))).resize(192, 192).png({ compressionLevel: 9 }).toFile(join(root, "public", "icon-192.png"));
await sharp(Buffer.from(iconSvg(false))).resize(48, 48).png().toFile(join(root, "app", "icon.png"));
await sharp(Buffer.from(iconMarkSvg())).resize(64, 64).png().toFile(join(root, "public", "favicon.png"));

console.log("brand assets written");
