import { getLenis } from "./lenisStore";

/**
 * Reference-counted page scroll lock shared by the preloader, the menu
 * overlay and the subscribe dialog. With Lenis running we stop it; without
 * Lenis (reduced motion or before hydration) we fall back to `overflow: hidden`.
 */
let locks = 0;

export function isScrollLocked(): boolean {
  return locks > 0;
}

export function lockScroll(): void {
  locks += 1;
  if (locks !== 1) return;
  const lenis = getLenis();
  if (lenis) {
    lenis.stop();
  } else {
    document.documentElement.style.overflow = "hidden";
  }
}

export function unlockScroll(): void {
  if (locks === 0) return;
  locks -= 1;
  if (locks !== 0) return;
  const lenis = getLenis();
  if (lenis) {
    lenis.start();
  } else {
    document.documentElement.style.overflow = "";
  }
}
