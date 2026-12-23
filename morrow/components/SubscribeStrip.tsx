"use client";

import { useUI } from "./UIContext";
import { site } from "@/lib/data/site";
import { ArrowRight, ArrowUpRight } from "./Icons";
import { BarWeave } from "./BarWeave";
import styles from "./SubscribeStrip.module.css";

/**
 * Mid-page subscribe call-to-action: a full-spectrum bar band above the
 * oversized "Good news in your inbox" line. Both the line and the pill open
 * the subscribe dialog.
 */
export function SubscribeStrip() {
  const { openSubscribe } = useUI();

  return (
    <section className={styles.strip} aria-labelledby="subscribe-strip-title">
      <div aria-hidden="true" className={styles.bandWrap}>
        <BarWeave layout="band" className={styles.band} />
      </div>
      <div className={`wrap ${styles.inner}`}>
        <button type="button" className={`${styles.big} jsOnly`} onClick={openSubscribe}>
          <span id="subscribe-strip-title">Good news in your inbox</span>
          <ArrowUpRight size={40} className={styles.bigArrow} />
        </button>
        {/* Without JavaScript the dialog cannot open, so the buttons are hidden
            (see .jsOnly in layout.tsx) and this mailto note takes their place. */}
        <noscript>
          <p className={styles.big} id="subscribe-strip-title">
            Good news in your inbox
          </p>
        </noscript>
        <div className={styles.aside}>
          <p className={styles.asideText}>A short letter, a few times a year. New work, research notes, open studio invitations.</p>
          <button type="button" className={`${styles.pill} jsOnly`} onClick={openSubscribe}>
            Subscribe
            <ArrowRight size={18} />
          </button>
          <noscript>
            <a href={`mailto:${site.email}?subject=Subscribe`} className="link">
              Write to {site.email} to subscribe
              <ArrowRight size={18} />
            </a>
          </noscript>
        </div>
      </div>
    </section>
  );
}
