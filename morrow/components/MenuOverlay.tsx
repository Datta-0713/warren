"use client";

import { useState, type CSSProperties } from "react";
import Link from "next/link";
import { useUI } from "./UIContext";
import { useFocusTrap } from "@/lib/useFocusTrap";
import { site } from "@/lib/data/site";
import { BarWeave, toneClass, type WeaveTone } from "./BarWeave";
import styles from "./MenuOverlay.module.css";

/** Hovering a link tints the artwork below with that destination's colour (as on the reference). */
const LINK_TONE: Record<string, WeaveTone> = {
  "/practice": "laterite",
  "/people": "teal",
  "/careers": "marigold",
};

/**
 * Full-screen menu sheet under the fixed header: three large links (Work,
 * Practice, People), a row of four smaller ones, then the bar artwork rising
 * to fill the rest of the screen. Hovering Practice, People or Careers tints
 * the artwork. Focus is trapped while open; Esc closes; focus returns to the
 * toggle.
 */
export function MenuOverlay({ open }: { open: boolean }) {
  const { closeMenu } = useUI();
  const [tone, setTone] = useState<WeaveTone>("spectrum");
  const sheetRef = useFocusTrap<HTMLDivElement>(open, closeMenu);

  return (
    <div
      id="site-menu"
      ref={sheetRef}
      className={`${styles.sheet} ${open ? styles.sheetOpen : ""}`}
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      tabIndex={-1}
      inert={!open}
      onMouseLeave={() => setTone("spectrum")}
    >
      <div className={`wrap ${styles.navWrap}`}>
        <nav aria-label="Primary" className={styles.nav}>
          <ul className={styles.bigList}>
            {site.primaryNav.map((item, i) => (
              <li key={item.href} style={{ "--i": i } as CSSProperties}>
                <Link
                  href={item.href}
                  className={styles.bigLink}
                  onClick={closeMenu}
                  onMouseEnter={() => setTone(LINK_TONE[item.href] ?? "spectrum")}
                  onFocus={() => setTone(LINK_TONE[item.href] ?? "spectrum")}
                  onBlur={() => setTone("spectrum")}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <ul className={styles.smallList}>
            {site.secondaryNav.map((item, i) => (
              <li key={item.href} style={{ "--i": i + 3 } as CSSProperties}>
                <Link
                  href={item.href}
                  className={styles.smallLink}
                  onClick={closeMenu}
                  onMouseEnter={() => setTone(LINK_TONE[item.href] ?? "spectrum")}
                  onFocus={() => setTone(LINK_TONE[item.href] ?? "spectrum")}
                  onBlur={() => setTone("spectrum")}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className={`${styles.art} ${toneClass(tone)}`} aria-hidden="true">
        <BarWeave layout="panel" tone={tone} className={styles.artWeave} />
      </div>
    </div>
  );
}
