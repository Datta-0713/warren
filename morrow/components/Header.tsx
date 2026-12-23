"use client";

import Link from "next/link";
import { useUI } from "./UIContext";
import { Logo } from "./Logo";
import { SearchIcon, CloseIcon } from "./Icons";
import styles from "./Header.module.css";

/**
 * Fixed 64px header: logo left, search + menu toggle right. The menu toggle
 * opens the full-screen overlay; its two lines morph into a cross.
 */
export function Header({ menuOpen }: { menuOpen: boolean }) {
  const { openMenu, closeMenu } = useUI();

  return (
    <header className={styles.header} data-open={menuOpen ? "true" : "false"}>
      <div className={styles.inner}>
        <Logo onNavigate={menuOpen ? closeMenu : undefined} />
        <div className={styles.actions}>
          <Link href="/search" className={styles.iconBtn} aria-label="Search the site">
            <SearchIcon size={20} />
          </Link>
          <button
            type="button"
            className={`${styles.iconBtn} ${styles.burger}`}
            aria-expanded={menuOpen}
            aria-controls="site-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={menuOpen ? closeMenu : openMenu}
          >
            {menuOpen ? (
              <CloseIcon size={22} />
            ) : (
              <span className={styles.lines} aria-hidden="true">
                <span />
                <span />
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
