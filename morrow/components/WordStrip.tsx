"use client";

import { useEffect, useState } from "react";
import { heroWords } from "@/lib/data/site";
import { useReducedMotion } from "@/lib/useReducedMotion";
import styles from "./WordStrip.module.css";

/**
 * Home manifesto band: the huge "with ___" line whose slot cycles through
 * seven words, above the studio's working statement. Reduced motion shows a
 * single static word; the cycle is decorative (aria-hidden) with an
 * equivalent label on the heading.
 */
export function WordStrip() {
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(0);
  const count = heroWords.length;

  useEffect(() => {
    if (reduced) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % count), 2300);
    return () => window.clearInterval(id);
  }, [reduced, count]);

  /* Reduced motion: hold a single word instead of cycling. */
  const shown = reduced ? 0 : index;

  return (
    <section className={styles.strip} aria-labelledby="with-title">
      <div className="wrap">
        <h2
          id="with-title"
          className={styles.line}
          aria-label="With: collective, consciousness, conversations, wisdom, action, ambition, culture"
        >
          <span className={styles.fixed} aria-hidden="true">
            with
          </span>
          <span className={styles.slot} aria-hidden="true">
            <span key={shown} className={styles.word}>
              {heroWords[shown]}
            </span>
          </span>
          <span className={styles.plus} aria-hidden="true">
            +
          </span>
        </h2>
        <div className={styles.bottom}>
          <p className={styles.para}>
            We are architects, urbanists, researchers and makers working from Bengaluru and Hyderabad. A building is a
            partnership — with the people who use it, the people who build it, and the place that holds it.
          </p>
        </div>
      </div>
    </section>
  );
}
