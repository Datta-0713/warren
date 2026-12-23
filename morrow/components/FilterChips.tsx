"use client";

import styles from "./FilterChips.module.css";

/**
 * A labelled row of toggle chips. The first option is normally "All".
 * Chips are plain buttons with `aria-pressed`, so they work with keyboard,
 * screen readers and touch without any custom listbox behaviour.
 */
export function FilterChips({
  label,
  options,
  value,
  onChange,
  hideLabel = false,
}: {
  label: string;
  options: readonly string[];
  value: string;
  onChange: (value: string) => void;
  hideLabel?: boolean;
}) {
  return (
    <div className={styles.group} role="group" aria-label={label}>
      <span className={`${styles.legend} ${hideLabel ? "srOnly" : ""}`} aria-hidden={hideLabel || undefined}>
        {label}
      </span>
      <div className={styles.chips}>
        {options.map((opt) => (
          <button
            key={opt}
            type="button"
            className={styles.chip}
            aria-pressed={value === opt}
            onClick={() => onChange(opt)}
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  );
}
