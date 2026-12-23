import type Lenis from "lenis";

/** Single shared Lenis instance, set by SmoothScroll and read by scrollLock. */
let lenis: Lenis | null = null;

export function setLenis(instance: Lenis | null): void {
  lenis = instance;
}

export function getLenis(): Lenis | null {
  return lenis;
}
