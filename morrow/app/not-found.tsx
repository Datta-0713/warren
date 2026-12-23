import type { Metadata } from "next";
import Link from "next/link";
import { BarWeave } from "@/components/BarWeave";
import { ArrowRight } from "@/components/Icons";
import styles from "./not-found.module.css";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <section className={styles.wrap} aria-labelledby="nf-title">
      <div className={`wrap ${styles.copy}`}>
        <h1 id="nf-title" className={`tHero ${styles.title}`}>
          This page has <span className={styles.l2}>moved on.</span>
        </h1>
        <p className={styles.text}>
          The link may be old, or the page may have been renamed. Everything we have built is still a click away.
        </p>
        <div className={styles.actions}>
          <Link href="/work" className="btn">
            Browse the work
            <ArrowRight size={18} />
          </Link>
          <Link href="/" className="arrowLink">
            Back to the home page
            <ArrowRight size={20} />
          </Link>
        </div>
      </div>
      <div className={styles.weaveWrap} aria-hidden="true">
        <BarWeave layout="band" tone="spectrum" className={styles.weave} />
      </div>
    </section>
  );
}
