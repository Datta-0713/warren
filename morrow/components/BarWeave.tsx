import type { CSSProperties, ReactNode } from "react";

/**
 * Bar-grid — the studio's colour-block artwork, built on the same measure as
 * the reference: equal-width columns, equal white gutters, shared top and
 * bottom lines, with a few two-column-wide strips tucked behind the columns.
 * Each layout is declared as blocks on a column grid (column index, span,
 * top/bottom %) so alignment is exact at every width.
 *
 * Blocks start closed (scaleY 0, showing a light-grey placeholder) only when
 * JS is running and open when RevealController adds `.in`.
 */

export type WeaveTone = "spectrum" | "monsoon" | "laterite" | "marigold" | "teal";
export type WeaveLayout = "hero" | "page" | "panel" | "band" | "footer" | "pair";

type Swatch = "blue" | "red" | "maroon" | "orange" | "yellow" | "pink" | "aqua" | "sage" | "forest" | "panel";

type Block = {
  /** first column (0-based) */
  c: number;
  /** columns spanned, including the gutters between them (default 1) */
  s?: number;
  /** top / bottom as % of the box height */
  t: number;
  b: number;
  k: Swatch;
};

type Grid = { inset: number; col: number; gutter: number };

/* Proportions measured from the reference hero at 1440:
   columns 138px, gutters 102px, 36px side inset. */
const GRID_DESKTOP: Grid = { inset: 2.5, col: 9.78, gutter: 7.27 };
/** Narrow screens for the home hero: the whole "M" fitted across the width so the letter still reads (the reference crops its "W" here, which would cut ours to a corner). */
const GRID_HERO_MOBILE: Grid = { inset: 5, col: 12.6, gutter: 6.8 };
/** Narrow screens for inner pages: four columns fitted to the width. */
const GRID_FIT: Grid = { inset: 5, col: 18.5, gutter: 6 };
/** Home partnership art: three columns spanning the art box (same ratio as the hero). */
const GRID_PAIR_D: Grid = { inset: 0, col: 22.5, gutter: 16.25 };
const GRID_PAIR_M: Grid = { inset: 0, col: 25, gutter: 12.5 };

/* ------------------------------------------------------------------ */
/* Compositions                                                        */
/* ------------------------------------------------------------------ */

/**
 * Flip a composition top-to-bottom (rows swap around the 50% line), keeping
 * the colour order of the columns. Used for the home hero: the reference's
 * artwork reads as a "W"; mirrored it reads as an "M" for Morrow — stems at
 * the outer columns, the middle dipping down.
 */
function flipV(blocks: Block[]): Block[] {
  return blocks.map((b) => {
    const t = +(100 - b.b).toFixed(1);
    const bottom = +(100 - b.t).toFixed(1);
    return { ...b, t, b: bottom };
  });
}

/**
 * Home hero ("M"). Wide strips come first (they sit behind the full-height
 * columns): forest over cols 0–1, aqua under cols 1–2, orange over 2–3.
 * Rows: 0 → 20.9% → 79.6% → 100%. The same artwork, and the same geometry,
 * is cut out of the opening panel so the hero shape can play the video.
 */
const HERO_DESKTOP: Block[] = flipV([
  { c: 0, s: 2, t: 79.1, b: 100, k: "forest" },
  { c: 1, s: 2, t: 0, b: 20.4, k: "aqua" },
  { c: 2, s: 2, t: 79.1, b: 100, k: "orange" },
  { c: 0, t: 0, b: 79.1, k: "sage" },
  { c: 1, t: 20.4, b: 100, k: "red" },
  { c: 2, t: 20.4, b: 79.1, k: "maroon" },
  { c: 3, t: 0, b: 79.1, k: "yellow" },
  { c: 4, t: 0, b: 20.4, k: "pink" },
  { c: 4, t: 20.4, b: 100, k: "blue" },
  { c: 5, t: 0, b: 100, k: "maroon" },
]);

const HERO_MOBILE: Block[] = flipV([
  { c: 0, s: 2, t: 79.1, b: 100, k: "forest" },
  { c: 1, s: 2, t: 0, b: 20.4, k: "aqua" },
  { c: 2, s: 2, t: 79.1, b: 100, k: "orange" },
  { c: 0, t: 0, b: 79.1, k: "sage" },
  { c: 1, t: 20.4, b: 100, k: "red" },
  { c: 2, t: 20.4, b: 79.1, k: "maroon" },
  { c: 3, t: 0, b: 79.1, k: "yellow" },
  { c: 4, t: 0, b: 20.4, k: "pink" },
  { c: 4, t: 20.4, b: 100, k: "blue" },
]);

/** Inner-page colour panels: light bars cut into a single flat colour. */
const PAGE_DESKTOP: Block[] = [
  { c: 1, s: 2, t: 62, b: 100, k: "panel" },
  { c: 3, s: 2, t: 0, b: 22, k: "panel" },
  { c: 0, t: 0, b: 100, k: "panel" },
  { c: 1, t: 0, b: 62, k: "panel" },
  { c: 2, t: 0, b: 62, k: "panel" },
  { c: 3, t: 22, b: 100, k: "panel" },
  { c: 4, t: 22, b: 100, k: "panel" },
  { c: 5, t: 0, b: 100, k: "panel" },
];

const PAGE_MOBILE: Block[] = [
  { c: 0, s: 2, t: 62, b: 100, k: "panel" },
  { c: 0, t: 0, b: 62, k: "panel" },
  { c: 1, t: 0, b: 62, k: "panel" },
  { c: 2, t: 0, b: 100, k: "panel" },
  { c: 3, t: 22, b: 100, k: "panel" },
];

/** White-ground inner pages (Work, Contact): the multi-colour composition. */
const SPECTRUM_DESKTOP: Block[] = [
  { c: 1, s: 2, t: 0, b: 20.4, k: "aqua" },
  { c: 3, s: 2, t: 0, b: 20.4, k: "orange" },
  { c: 4, s: 2, t: 79.1, b: 100, k: "forest" },
  { c: 0, t: 0, b: 79.1, k: "blue" },
  { c: 0, t: 79.1, b: 100, k: "aqua" },
  { c: 1, t: 20.4, b: 100, k: "red" },
  { c: 2, t: 20.4, b: 100, k: "maroon" },
  { c: 3, t: 20.4, b: 100, k: "yellow" },
  { c: 4, t: 20.4, b: 79.1, k: "pink" },
  { c: 5, t: 0, b: 79.1, k: "maroon" },
];

const SPECTRUM_MOBILE: Block[] = [
  { c: 1, s: 2, t: 0, b: 20.4, k: "aqua" },
  { c: 2, s: 2, t: 79.1, b: 100, k: "forest" },
  { c: 0, t: 0, b: 79.1, k: "blue" },
  { c: 0, t: 79.1, b: 100, k: "aqua" },
  { c: 1, t: 20.4, b: 100, k: "red" },
  { c: 2, t: 20.4, b: 79.1, k: "maroon" },
  { c: 3, t: 0, b: 79.1, k: "yellow" },
];

/** Home partnership art: three columns, two wide strips (orange / aqua / sage / yellow). */
const PAIR_DESKTOP: Block[] = [
  { c: 1, s: 2, t: 0, b: 15, k: "aqua" },
  { c: 0, s: 3, t: 76, b: 100, k: "yellow" },
  { c: 0, t: 0, b: 76, k: "orange" },
  { c: 1, t: 15, b: 76, k: "sage" },
];

const PAIR_MOBILE: Block[] = [
  { c: 1, s: 2, t: 0, b: 15, k: "aqua" },
  { c: 0, s: 3, t: 76, b: 100, k: "yellow" },
  { c: 0, t: 0, b: 76, k: "orange" },
  { c: 1, t: 15, b: 76, k: "sage" },
];

/** Full-width strip (subscribe band, 404, menu). Single colour per block. */
const BAND_DESKTOP: Block[] = [
  { c: 0, s: 2, t: 0, b: 100, k: "orange" },
  { c: 2, t: 0, b: 100, k: "aqua" },
  { c: 3, t: 0, b: 100, k: "yellow" },
  { c: 4, s: 2, t: 0, b: 100, k: "pink" },
];

const BAND_MOBILE: Block[] = [
  { c: 0, s: 2, t: 0, b: 100, k: "orange" },
  { c: 2, t: 0, b: 100, k: "aqua" },
  { c: 3, t: 0, b: 100, k: "yellow" },
];

/** Footer artwork on ink. */
const FOOTER_DESKTOP: Block[] = [
  { c: 1, s: 2, t: 62, b: 100, k: "aqua" },
  { c: 3, s: 2, t: 0, b: 22, k: "yellow" },
  { c: 0, t: 0, b: 100, k: "orange" },
  { c: 1, t: 0, b: 62, k: "pink" },
  { c: 2, t: 0, b: 62, k: "sage" },
  { c: 3, t: 22, b: 100, k: "blue" },
  { c: 4, t: 22, b: 100, k: "maroon" },
  { c: 5, t: 0, b: 100, k: "forest" },
];

const FOOTER_MOBILE: Block[] = [
  { c: 0, s: 2, t: 62, b: 100, k: "aqua" },
  { c: 0, t: 0, b: 62, k: "orange" },
  { c: 1, t: 0, b: 62, k: "pink" },
  { c: 2, t: 0, b: 100, k: "blue" },
  { c: 3, t: 22, b: 100, k: "sage" },
];

type Variant = { desktop: { grid: Grid; blocks: Block[] }; mobile: { grid: Grid; blocks: Block[] }; single?: boolean };

/** White-ground inner pages (layout="page" + tone="spectrum") use the multi-colour grid. */
const SPECTRUM_VARIANT: Variant = {
  desktop: { grid: GRID_DESKTOP, blocks: SPECTRUM_DESKTOP },
  mobile: { grid: GRID_FIT, blocks: SPECTRUM_MOBILE },
};

const LAYOUTS: Record<WeaveLayout, Variant> = {
  hero: {
    desktop: { grid: GRID_DESKTOP, blocks: HERO_DESKTOP },
    mobile: { grid: GRID_HERO_MOBILE, blocks: HERO_MOBILE },
  },
  page: {
    desktop: { grid: GRID_DESKTOP, blocks: PAGE_DESKTOP },
    mobile: { grid: GRID_FIT, blocks: PAGE_MOBILE },
  },
  /* Always the light-bar pattern (menu art), whatever the tone. */
  panel: {
    desktop: { grid: GRID_DESKTOP, blocks: PAGE_DESKTOP },
    mobile: { grid: GRID_FIT, blocks: PAGE_MOBILE },
  },
  band: {
    desktop: { grid: GRID_DESKTOP, blocks: BAND_DESKTOP },
    mobile: { grid: GRID_FIT, blocks: BAND_MOBILE },
  },
  footer: {
    desktop: { grid: GRID_DESKTOP, blocks: FOOTER_DESKTOP },
    mobile: { grid: GRID_FIT, blocks: FOOTER_MOBILE },
  },
  pair: {
    desktop: { grid: GRID_PAIR_D, blocks: PAIR_DESKTOP },
    mobile: { grid: GRID_PAIR_M, blocks: PAIR_MOBILE },
  },
};

const SWATCH_CLASS: Record<Swatch, string> = {
  blue: "cBlue",
  red: "cRed",
  maroon: "cMaroon",
  orange: "cOrange",
  yellow: "cYellow",
  pink: "cPink",
  aqua: "cAqua",
  sage: "cSage",
  forest: "cForest",
  panel: "cPanel",
};

const TONE_CLASS: Record<WeaveTone, string> = {
  spectrum: "toneSpectrum",
  monsoon: "toneMonsoon",
  laterite: "toneLaterite",
  marigold: "toneMarigold",
  teal: "toneTeal",
};

export const toneClass = (tone: WeaveTone) => TONE_CLASS[tone];

export type WeaveRect = { x: number; y: number; w: number; h: number };

function rectsFor(grid: Grid, blocks: Block[]): WeaveRect[] {
  return blocks.map((b) => {
    const span = b.s ?? 1;
    return {
      x: (grid.inset + b.c * (grid.col + grid.gutter)) / 100,
      y: b.t / 100,
      w: (span * grid.col + (span - 1) * grid.gutter) / 100,
      h: (b.b - b.t) / 100,
    };
  });
}

/**
 * The hero shape as fractions of its box (0–1), for both breakpoints. The
 * opening panel cuts these rectangles out of its blue sheet with an SVG mask
 * so the ocean clip plays inside the very same bars as the hero artwork.
 */
export function heroMaskRects(): { desktop: WeaveRect[]; mobile: WeaveRect[] } {
  const def = LAYOUTS.hero;
  return {
    desktop: rectsFor(def.desktop.grid, def.desktop.blocks),
    mobile: rectsFor(def.mobile.grid, def.mobile.blocks),
  };
}

function renderBlocks(grid: Grid, blocks: Block[], keyPrefix: string) {
  return blocks.map((b, i) => {
    const span = b.s ?? 1;
    const left = grid.inset + b.c * (grid.col + grid.gutter);
    const width = span * grid.col + (span - 1) * grid.gutter;
    /* Blocks that sit above another block overlap it by a hair (0.08%) so
       no sub-pixel seam shows between stacked colours. */
    const grow = b.b < 100 ? 0.08 : 0;
    const style: CSSProperties = {
      left: `${left}%`,
      top: `${b.t}%`,
      width: `${width}%`,
      height: `${b.b - b.t + grow}%`,
      ["--d" as string]: 90 + b.c * 95 + (b.t > 0 ? 70 : 0),
    };
    return (
      <span key={`${keyPrefix}-${i}`} className="bar barCol" style={style}>
        <span className={`barBg ${SWATCH_CLASS[b.k]}`} />
      </span>
    );
  });
}

type BarWeaveProps = {
  layout: WeaveLayout;
  /** Sets the colour-panel variables used by layout="page" (and the page hero). */
  tone?: WeaveTone;
  className?: string;
  /** Content laid inside the weave box. */
  children?: ReactNode;
};

export function BarWeave({ layout, tone = "spectrum", className = "", children }: BarWeaveProps) {
  const def = layout === "page" && tone === "spectrum" ? SPECTRUM_VARIANT : LAYOUTS[layout];
  return (
    <div className={`weave ${TONE_CLASS[tone]} ${className}`.trim()} data-weave aria-hidden="true">
      <div className="weaveLayer weaveLayerMobile">{renderBlocks(def.mobile.grid, def.mobile.blocks, "m")}</div>
      <div className="weaveLayer weaveLayerDesktop">{renderBlocks(def.desktop.grid, def.desktop.blocks, "d")}</div>
      {children}
    </div>
  );
}
