"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "@/lib/useReducedMotion";

declare global {
  interface Window {
    __morrowRevealTimers?: number[];
  }
}

/**
 * One global reveal pass per route. Everything is visible in the HTML by
 * default; only when JS is running and motion is allowed do we animate:
 *  - `[data-weave]`   → adds `.in` when the pattern scrolls into view, which
 *                       opens its bars (CSS transitions, delays via --d)
 *  - `[data-reveal]`  → fades/rises in (optional `data-reveal-delay` in ms)
 *  - `[data-parallax]`→ drifts vertically while its section passes (≥768 px)
 * Under reduced motion everything is marked `.in` immediately.
 */
export function RevealController({ ready }: { ready: boolean }) {
  const pathname = usePathname();
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!ready) return;

    const weaves = Array.from(document.querySelectorAll<HTMLElement>("[data-weave]"));
    const reveals = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));

    if (reduced) {
      weaves.forEach((el) => el.classList.add("in"));
      reveals.forEach((el) => el.classList.add("in"));
      return;
    }

    const timers: number[] = [];
    window.__morrowRevealTimers = timers;

    // --- reveal + weave observer -------------------------------------------
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          el.classList.add("in");
          io.unobserve(el);
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.01 },
    );

    for (const el of [...weaves, ...reveals]) {
      // Anything already inside the first viewport opens as soon as the
      // opening panel has handed over; the observer fires on the next frame.
      io.observe(el);
    }

    // --- parallax ------------------------------------------------------------
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add("(min-width: 768px)", () => {
        gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
          const amount = Number(el.dataset.parallax || "-10");
          const trigger = el.closest<HTMLElement>("[data-parallax-section]") ?? el.parentElement ?? el;
          gsap.fromTo(
            el,
            { yPercent: -amount * 0.5 },
            {
              yPercent: amount * 0.5,
              ease: "none",
              scrollTrigger: {
                trigger,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            },
          );
        });
      });
    });

    // Refresh once fonts/layout settle.
    const refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 350);
    timers.push(refreshTimer);

    return () => {
      io.disconnect();
      ctx.revert();
      mm.revert();
      window.clearTimeout(refreshTimer);
    };
  }, [ready, reduced, pathname]);

  return null;
}
