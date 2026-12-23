import { BarWeave, toneClass, type WeaveTone } from "./BarWeave";
import styles from "./PageHero.module.css";

/**
 * Inner-page hero, following the reference: the heading sits on the page's
 * colour panel (line 1 in black, line 2 in a lighter tint of the panel) and
 * the bar-grid artwork is cut into the panel below it. On white-ground pages
 * (tone="spectrum") the same heading sits on white above the multi-colour grid.
 */
export function PageHero({
  line1,
  line2,
  tone = "spectrum",
}: {
  line1: string;
  line2: string;
  tone?: WeaveTone;
}) {
  return (
    <section className={`${styles.hero} ${toneClass(tone)}`} aria-labelledby="page-title">
      <div className={`wrap ${styles.head}`}>
        <h1 id="page-title" className={`tHero ${styles.title}`}>
          <span className={styles.l1}>{line1}</span>{" "}
          <span className={styles.l2}>{line2}</span>
        </h1>
      </div>
      <div className={styles.weaveWrap} aria-hidden="true">
        <BarWeave layout="page" tone={tone} className={styles.weave} />
      </div>
    </section>
  );
}
