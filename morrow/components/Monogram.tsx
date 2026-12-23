import { initials, personTint } from "@/lib/data/people";
import styles from "./Monogram.module.css";

/**
 * People are shown as monogram tiles drawn from the palette — no photographs
 * of real people. Purely decorative (aria-hidden): the name is always printed
 * next to the tile.
 */
export function Monogram({
  name,
  size = "md",
  className = "",
}: {
  name: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const tint = personTint(name);
  return (
    <span
      className={`${styles.tile} ${styles[size]} ${styles[tint]} ${className}`.trim()}
      aria-hidden="true"
    >
      <span className={styles.initials}>{initials(name)}</span>
    </span>
  );
}
