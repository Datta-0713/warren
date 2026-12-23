import Link from "next/link";
import styles from "./Logo.module.css";

/** Morrow mark: three equal bars on the same grid as the page artwork (20×20 box). */
export function LogoMark({ size = 30, tone = "ink" }: { size?: number; tone?: "ink" | "paper" }) {
  const fill = tone === "ink" ? "var(--ink)" : "var(--paper)";
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" aria-hidden="true" focusable="false" className={styles.mark}>
      <rect x="0" y="0" width="4.4" height="20" fill={fill} />
      <rect x="7.8" y="0" width="4.4" height="20" fill={fill} />
      <rect x="15.6" y="0" width="4.4" height="20" fill={fill} />
    </svg>
  );
}

/**
 * Brand lockup: three-bar mark + "MORROW" wordmark. Used in the header and as
 * the link home; `tone="paper"` for dark surfaces.
 */
export function Logo({ tone = "ink", onNavigate }: { tone?: "ink" | "paper"; onNavigate?: () => void }) {
  return (
    <Link href="/" className={`${styles.logo} ${tone === "paper" ? styles.logoPaper : ""}`} aria-label="Morrow Architects — home" onClick={onNavigate}>
      <LogoMark size={20} tone={tone} />
      <span className={styles.word} aria-hidden="true">
        Morrow
      </span>
      <span className={styles.sub} aria-hidden="true">
        Architects
      </span>
    </Link>
  );
}
