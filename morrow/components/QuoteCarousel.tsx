"use client";

import { useReducedMotion } from "@/lib/useReducedMotion";
import { useRail } from "@/lib/useRail";
import type { TeamQuote } from "@/lib/data/careers";
import { Monogram } from "./Monogram";
import { ArrowLeft, ArrowRight } from "./Icons";
import styles from "./QuoteCarousel.module.css";

/**
 * Team-quote carousel for the careers page: one card per colleague (monogram,
 * name, role, year joined, long quote). Arrow buttons, drag, arrow keys and a
 * polite live counter; no auto-advance so people can read at their own pace.
 */
export function QuoteCarousel({ quotes, label }: { quotes: TeamQuote[]; label: string }) {
  const reduced = useReducedMotion();
  const rail = useRail({
    count: quotes.length,
    autoMs: 0,
    reduced,
    labelFor: (i) => quotes[i]?.name ?? "",
  });
  const { index, status, viewportRef, trackRef, dragHandlers } = rail;

  return (
    <section
      className={styles.carousel}
      aria-roledescription="carousel"
      aria-label={label}
      onPointerEnter={() => rail.setPaused(true)}
      onPointerLeave={() => rail.setPaused(false)}
    >
      <div
        ref={viewportRef}
        className={styles.viewport}
        role="group"
        aria-label="Team quotes — use the arrow keys or the previous and next buttons"
        tabIndex={0}
        {...dragHandlers}
      >
        <ul ref={trackRef as unknown as React.RefObject<HTMLUListElement>} className={styles.track}>
          {quotes.map((q, i) => (
            <li
              key={q.name}
              className={styles.slide}
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${quotes.length}: ${q.name}`}
            >
              <figure className={styles.card}>
                <div className={styles.who}>
                  <Monogram name={q.name} size="md" />
                  <figcaption>
                    <span className={`tSm ${styles.name}`}>{q.name}</span>
                    <span className={styles.role}>{q.role}</span>
                    <span className={styles.since}>
                      With Morrow since <span className="num">{q.since}</span>
                    </span>
                  </figcaption>
                </div>
                <blockquote className={styles.quote}>
                  <p>&ldquo;{q.quote}&rdquo;</p>
                </blockquote>
              </figure>
            </li>
          ))}
        </ul>
      </div>

      <div className={`wrap ${styles.controls}`}>
        <p className={styles.counter} aria-hidden="true">
          <span className="num">{index + 1}</span> of <span className="num">{quotes.length}</span>
        </p>
        <div className={styles.progress} aria-hidden="true">
          <span className={styles.progressBar} style={{ width: `${((index + 1) / quotes.length) * 100}%` }} />
        </div>
        <div className={styles.buttons}>
          <button type="button" className={styles.arrowBtn} onClick={() => rail.prev(true)} aria-label="Previous quote">
            <ArrowLeft size={20} />
          </button>
          <button type="button" className={styles.arrowBtn} onClick={() => rail.next(true)} aria-label="Next quote">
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
