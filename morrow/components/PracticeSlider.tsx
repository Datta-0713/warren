"use client";

import Image from "next/image";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { useRail } from "@/lib/useRail";
import { ArrowLeft, ArrowRight } from "./Icons";
import styles from "./PracticeSlider.module.css";

export type Slide = { image: string; alt: string; caption: string };

/**
 * Practice image slider: full-width 16:9 frames with a caption and a live
 * "1 of 5" counter. Advances on a timer, pauses on hover/focus, and supports
 * drag, the arrow buttons and ArrowLeft / ArrowRight / Home / End keys.
 */
export function PracticeSlider({ slides, label }: { slides: Slide[]; label: string }) {
  const reduced = useReducedMotion();
  const rail = useRail({
    count: slides.length,
    autoMs: 5200,
    reduced,
    labelFor: (i) => slides[i]?.caption ?? "",
  });
  const { index, status, viewportRef, trackRef, dragHandlers } = rail;

  return (
    <section
      className={styles.slider}
      aria-roledescription="carousel"
      aria-label={label}
      onPointerEnter={() => rail.setPaused(true)}
      onPointerLeave={() => rail.setPaused(false)}
      onFocusCapture={() => rail.setPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) rail.setPaused(false);
      }}
    >
      <div
        ref={viewportRef}
        className={styles.viewport}
        role="group"
        aria-label="Slides — use the arrow keys or the previous and next buttons"
        tabIndex={0}
        {...dragHandlers}
      >
        <ul ref={trackRef as unknown as React.RefObject<HTMLUListElement>} className={styles.track}>
          {slides.map((s, i) => (
            <li
              key={s.image}
              className={styles.slide}
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${slides.length}: ${s.caption}`}
            >
              <figure>
                <div className={styles.media}>
                  <Image
                    src={`/images/${s.image}`}
                    alt={s.alt}
                    fill
                    sizes="(min-width: 1366px) 1240px, 92vw"
                    className={styles.img}
                    draggable={false}
                  />
                </div>
                <figcaption className={styles.cap}>{s.caption}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>

      <div className={`wrap ${styles.controls}`}>
        <p className={styles.counter} aria-hidden="true">
          <span className="num">{index + 1}</span> of <span className="num">{slides.length}</span>
        </p>
        <div className={styles.progress} aria-hidden="true">
          <span className={styles.progressBar} style={{ width: `${((index + 1) / slides.length) * 100}%` }} />
        </div>
        <div className={styles.buttons}>
          <button type="button" className={styles.arrowBtn} onClick={() => rail.prev(true)} aria-label="Previous slide">
            <ArrowLeft size={20} />
          </button>
          <button type="button" className={styles.arrowBtn} onClick={() => rail.next(true)} aria-label="Next slide">
            <ArrowRight size={20} />
          </button>
        </div>
      </div>
      <p className="srOnly" role="status" aria-live="polite">
        {status}
      </p>
    </section>
  );
}
