"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { setLenis } from "@/lib/lenisStore";
import { isScrollLocked } from "@/lib/scrollLock";
import { useReducedMotion } from "@/lib/useReducedMotion";

/**
 * Lenis inertial scrolling driven by GSAP's ticker (autoRaf off), so every
 * scroll-linked animation shares one clock. Disabled under reduced motion,
 * where native scrolling is used instead.
 */
export function SmoothScroll() {
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) {
      setLenis(null);
      return;
    }
    gsap.registerPlugin(ScrollTrigger);
    const lenis = new Lenis({
      lerp: 0.1,
      wheelMultiplier: 1,
      smoothWheel: true,
      autoRaf: false,
    });
    setLenis(lenis);
    if (isScrollLocked()) lenis.stop();

    lenis.on("scroll", () => ScrollTrigger.update());
    const raf = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(raf);
      lenis.destroy();
      setLenis(null);
    };
  }, [reduced]);

  return null;
}
