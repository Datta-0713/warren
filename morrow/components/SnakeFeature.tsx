"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "@/lib/useReducedMotion";
import styles from "./SnakeFeature.module.css";

export type SnakeSwatch = "blue" | "red" | "maroon" | "orange" | "yellow" | "pink" | "aqua" | "sage" | "forest";
export type SnakeBar = {
  /** first column (0–5) on the artwork's six-column grid */
  c: number;
  /** columns spanned, including the gutters between them (default 1; fractions allowed) */
  s?: number;
  k: SnakeSwatch;
  /** full-height column, or a strip across the top / bottom of the artwork */
  pos: "full" | "top" | "bottom";
};

export type SnakeFeatureProps = {
  id: string;
  /** Headline under the photograph (plain black text on white). */
  title: string;
  href: string;
  cta: string;
  image: string;
  alt: string;
  /** "wide" fills the column; "indent" starts the photo at pattern column 1 and runs to the right margin. */
  layout: "wide" | "indent";
  /** Extra white space above the section (10% or 15% of the viewport width). */
  gap?: "sm" | "lg";
  /** Artwork painted behind the photo, back to front. */
  bars: SnakeBar[];
  priority?: boolean;
};

/* Artwork geometry measured from the reference's snake-parallax patterns at
   1425px: six columns of 162px with 81px gutters, starting 25px in; columns
   run from 54px to 950px inside a 1425 × 975 pattern box. Everything below
   is expressed as a percentage of that box so it scales with the viewport. */
const INSET = 1.75;
const COL = 11.37;
const GUTTER = 5.68;
const PITCH = COL + GUTTER;
const BOX_TOP = 5.56;
const BOX_BOTTOM = 97.37;
const STRIP = 16.53;

const SWATCH: Record<SnakeSwatch, string> = {
  blue: "cBlue",
  red: "cRed",
  maroon: "cMaroon",
  orange: "cOrange",
  yellow: "cYellow",
  pink: "cPink",
  aqua: "cAqua",
  sage: "cSage",
  forest: "cForest",
};

function barStyle(b: SnakeBar): CSSProperties {
  const span = b.s ?? 1;
  const top = b.pos === "top" ? BOX_TOP : b.pos === "bottom" ? BOX_BOTTOM - STRIP : BOX_TOP;
  const height = b.pos === "full" ? BOX_BOTTOM - BOX_TOP : STRIP;
  return {
    left: `${INSET + b.c * PITCH}%`,
    top: `${top}%`,
    width: `${span * COL + (span - 1) * GUTTER}%`,
    height: `${height}%`,
  };
}

/**
 * Home feature section in the reference's "snake-parallax" form: a large
 * white-ground photograph with colour bars emerging from behind its top edge,
 * followed by a huge plain headline and a quiet grey link. No captions or
 * cards sit on the image.
 *
 * On scroll the columns rise out from behind the photograph and the top
 * strips slide in from the sides (scrub), so the artwork appears to snake out
 * as the section enters. Reduced motion and no-JS show the settled artwork.
 */
export function SnakeFeature({
  id,
  title,
  href,
  cta,
  image,
  alt,
  layout,
  gap = "sm",
  bars,
  priority = false,
}: SnakeFeatureProps) {
  const rootRef = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const root = rootRef.current;
    if (!root) return;
    const layer = root.querySelector<HTMLElement>(`.${styles.layer}`);
    if (!layer) return;
    const items = Array.from(layer.querySelectorAll<HTMLElement>("[data-snake-bar]"));
    if (!items.length) return;

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: root,
          start: "top 92%",
          end: "top 28%",
          scrub: 0.6,
        },
      });
      items.forEach((el, i) => {
        const kind = el.dataset.snakeBar;
        if (kind === "full") {
          /* columns rise from below the photograph's top edge */
          tl.fromTo(el, { y: "36vw" }, { y: "0vw" }, i * 0.06);
        } else if (kind === "top") {
          /* top strips slide in from alternating sides */
          const dir = i % 2 === 0 ? -1 : 1;
          tl.fromTo(el, { x: `${dir * 14}vw` }, { x: "0vw" }, i * 0.06);
        }
      });
    }, root);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <section ref={rootRef} className={`${styles.section} ${gap === "lg" ? styles.sectionLg : ""}`} aria-labelledby={id}>
      <div className={styles.rel}>
        <div className={styles.spacer} />
        <div className={`${styles.content} ${layout === "indent" ? styles.contentIndent : ""}`}>
          <div className={styles.col}>
            <div className={styles.photo}>
              <Image
                src={`/images/${image}`}
                alt={alt}
                fill
                sizes="(min-width: 768px) 90vw, 100vw"
                className={styles.img}
                priority={priority}
              />
            </div>
            <h2 id={id} className={styles.title}>
              {title}
            </h2>
            <Link href={href} className={styles.link}>
              {cta}
            </Link>
          </div>
        </div>
        <div className={styles.layer} aria-hidden="true">
          {bars.map((b, i) => (
            <span key={i} className={`${styles.bar} bar barCol`} style={barStyle(b)} data-snake-bar={b.pos}>
              <span className={`${styles.barBg} barBg ${SWATCH[b.k]}`} />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
