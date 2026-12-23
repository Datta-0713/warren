"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { lockScroll, unlockScroll } from "@/lib/scrollLock";
import { heroMaskRects, type WeaveRect } from "./BarWeave";
import { LogoMark } from "./Logo";
import styles from "./Preloader.module.css";

const STORAGE_KEY = "morrow-preloader";

const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

const HERO_RECTS = heroMaskRects();

function MaskShape({ id, rects }: { id: string; rects: WeaveRect[] }) {
  return (
    <mask id={id} maskContentUnits="objectBoundingBox">
      {rects.map((r, i) => (
        <rect key={i} x={r.x} y={r.y} width={r.w} height={r.h} fill="#fff" />
      ))}
    </mask>
  );
}

/**
 * Opening panel, following the reference's first-visit intro: a full-screen
 * blue sheet with the studio's opening words and the hero's own bar shape
 * (the "M") cut out of it. The ocean clip plays inside those bars — at first
 * dimmed under a blue tint, then clear — before the sheet fades to white and
 * hands over to the home hero, whose blocks sweep down in colour.
 * Played once per browser session; skipped for `prefers-reduced-motion` and
 * never shown without JS (the markup is only rendered after mount, and the
 * inline boot script in layout.tsx removes its first-paint cover in the same
 * commit).
 */
export function Preloader({ onDone }: { onDone: () => void }) {
  const [show, setShow] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Decide whether to play, in a layout effect so nothing flickers.
  useIsoLayoutEffect(() => {
    document.documentElement.removeAttribute("data-boot");
    let seen = false;
    try {
      seen = sessionStorage.getItem(STORAGE_KEY) === "1";
    } catch {
      seen = false;
    }
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (seen || reduced) {
      onDone();
      return;
    }
    setShow(true);
  }, [onDone]);

  useEffect(() => {
    if (!show) return;
    const root = rootRef.current;
    if (!root) return;

    lockScroll();
    document.documentElement.classList.add("intro-lock");
    let finished = false;
    let revealed = false;

    /* Hand the page over while the blue sheet is still fading: the scroll
       lock is released and the hero opens its blocks, so they are filling
       with colour as the panel clears (as on the reference). */
    const reveal = () => {
      if (revealed) return;
      revealed = true;
      try {
        sessionStorage.setItem(STORAGE_KEY, "1");
      } catch {
        /* storage unavailable (private mode) — the panel simply plays again */
      }
      document.documentElement.classList.remove("intro-lock");
      unlockScroll();
      onDone();
    };
    const finish = () => {
      if (finished) return;
      finished = true;
      reveal();
      setShow(false);
    };

    const video = videoRef.current;
    if (video) {
      video.muted = true;
      const playing = video.play();
      if (playing && typeof playing.catch === "function") playing.catch(() => {});
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "expo.out" }, onComplete: finish });
      tl
        /* the clip is dimmed blue at first, then clears to full colour */
        .fromTo(`.${styles.tint}`, { opacity: 0.9 }, { opacity: 0, duration: 2.2, ease: "power2.inOut" }, 0.05)
        .fromTo(`.${styles.brand}`, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.5 }, 0)
        .fromTo(`.${styles.line}`, { yPercent: 112 }, { yPercent: 0, duration: 0.9, stagger: 0.08 }, 0.08)
        .fromTo(`.${styles.para}`, { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.7 }, 0.45)
        /* let the video play in the shape, then hand over to the hero: the
           opening words leave first, the sheet washes out to the closed hero
           (its pale placeholder bars), and only when the sheet is gone does
           `finish` release the page and open the hero's blocks in colour */
        .addLabel("reveal", "+=3.55")
        .to(`.${styles.top}`, { autoAlpha: 0, duration: 0.4, ease: "power2.in" }, "reveal")
        .to(root, { autoAlpha: 0, duration: 1.0, ease: "power2.inOut" }, "reveal+=0.35");
    }, root);

    return () => {
      ctx.revert();
      document.documentElement.classList.remove("intro-lock");
      if (!finished) {
        unlockScroll();
        onDone();
      }
    };
  }, [show, onDone]);

  if (!show) return null;

  return (
    <div ref={rootRef} className={styles.preloader} aria-hidden="true">
      <svg className={styles.maskSvg} focusable="false" aria-hidden="true">
        <defs>
          <MaskShape id="morrowHeroMaskD" rects={HERO_RECTS.desktop} />
          <MaskShape id="morrowHeroMaskM" rects={HERO_RECTS.mobile} />
        </defs>
      </svg>
      <div className={`wrap ${styles.top}`}>
        <p className={styles.brand}>
          <LogoMark size={16} tone="paper" />
          <span>Morrow Architects</span>
        </p>
        <p className={styles.heading}>
          <span className={styles.lineMask}>
            <span className={styles.line}>With ease,</span>
          </span>
          <span className={styles.lineMask}>
            <span className={styles.line}>with everyone.</span>
          </span>
        </p>
        <p className={styles.para}>
          Morrow is an architecture and urban-design practice in Bengaluru and Hyderabad. We design libraries, campuses,
          stations and streets for everyday life &mdash; with culture, climate and craft.
        </p>
      </div>
      <div className={styles.artWrap}>
        <div className={styles.art}>
          <div className={styles.stage}>
            <video
              ref={videoRef}
              className={styles.video}
              muted
              loop
              playsInline
              autoPlay
              preload="auto"
              poster="/media/hero-waves.jpg"
              tabIndex={-1}
            >
              <source src="/media/hero-waves.mp4" type="video/mp4" />
            </video>
          </div>
          <div className={styles.tint} />
        </div>
      </div>
    </div>
  );
}
