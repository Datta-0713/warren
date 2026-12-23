"use client";

import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type MouseEvent, type PointerEvent } from "react";

type RailOptions = {
  count: number;
  /** Auto-advance interval in ms; 0 disables. */
  autoMs?: number;
  reduced: boolean;
  /** Human label per slide, used for the polite status announcement. */
  labelFor?: (index: number) => string;
};

/**
 * Horizontal rail logic shared by the project and news rails:
 *  - translate the track so slide `index` sits at the left edge,
 *  - auto-advance (paused on hover, focus, drag or a hidden tab),
 *  - pointer drag with a snap threshold (a drag never triggers a link click),
 *  - ArrowLeft / ArrowRight / Home / End keyboard support,
 *  - a polite status string announced only for user-initiated moves.
 */
export function useRail({ count, autoMs = 5000, reduced, labelFor }: RailOptions) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [status, setStatus] = useState("");
  const trackRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const offsetRef = useRef(0);
  const indexRef = useRef(0);
  const drag = useRef({ active: false, startX: 0, startOffset: 0, moved: false });
  const suppressClick = useRef(false);

  const applyOffset = useCallback((nextOffset: number, animate: boolean) => {
    const track = trackRef.current;
    if (!track) return;
    track.style.transition = animate ? "transform 0.8s cubic-bezier(0.215, 0.61, 0.355, 1)" : "none";
    track.style.transform = `translate3d(${-nextOffset}px, 0, 0)`;
    offsetRef.current = nextOffset;
  }, []);

  const offsetFor = useCallback((i: number) => {
    const track = trackRef.current;
    const el = track?.children[i] as HTMLElement | undefined;
    return el ? el.offsetLeft : 0;
  }, []);

  // Position the track whenever the index, the slide count or the width changes.
  useEffect(() => {
    indexRef.current = index;
    const target = offsetFor(Math.min(index, Math.max(0, count - 1)));
    const id = window.requestAnimationFrame(() => applyOffset(target, true));
    return () => window.cancelAnimationFrame(id);
  }, [index, count, applyOffset, offsetFor]);

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;
    const ro = new ResizeObserver(() => {
      if (drag.current.active) return;
      applyOffset(offsetFor(indexRef.current), false);
    });
    ro.observe(viewport);
    return () => ro.disconnect();
  }, [applyOffset, offsetFor]);

  const moveTo = useCallback((i: number, user: boolean) => {
    if (count <= 0) return;
    const next = ((i % count) + count) % count;
    setIndex(next);
    if (user) {
      const label = labelFor ? labelFor(next) : "";
      setStatus(`${next + 1} of ${count}${label ? `: ${label}` : ""}`);
    }
  }, [count, labelFor]);

  const goTo = useCallback((i: number, user = true) => moveTo(i, user), [moveTo]);
  const next = useCallback((user = true) => moveTo(indexRef.current + 1, user), [moveTo]);
  const prev = useCallback((user = true) => moveTo(indexRef.current - 1, user), [moveTo]);

  // Auto-advance.
  useEffect(() => {
    if (reduced || !autoMs || count <= 1 || paused) return;
    const id = window.setInterval(() => {
      if (document.hidden) return;
      moveTo(indexRef.current + 1, false);
    }, autoMs);
    return () => window.clearInterval(id);
  }, [reduced, autoMs, count, paused, moveTo]);

  // Pointer drag.
  const onPointerDown = useCallback((event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    const track = trackRef.current;
    if (!track) return;
    drag.current = { active: true, startX: event.clientX, startOffset: offsetRef.current, moved: false };
    track.style.transition = "none";
    try {
      event.currentTarget.setPointerCapture(event.pointerId);
    } catch {
      /* capture is best-effort */
    }
  }, []);

  const onPointerMove = useCallback((event: PointerEvent<HTMLDivElement>) => {
    if (!drag.current.active) return;
    const dx = event.clientX - drag.current.startX;
    if (!drag.current.moved && Math.abs(dx) > 8) drag.current.moved = true;
    applyOffset(drag.current.startOffset - dx, false);
  }, [applyOffset]);

  const endDrag = useCallback(
    (event: PointerEvent<HTMLDivElement>) => {
      if (!drag.current.active) return;
      drag.current.active = false;
      const dx = event.clientX - drag.current.startX;
      if (drag.current.moved) {
        suppressClick.current = true;
        window.setTimeout(() => {
          suppressClick.current = false;
        }, 80);
      }
      if (Math.abs(dx) > 56) {
        if (dx < 0) next(true);
        else prev(true);
      } else {
        applyOffset(offsetFor(indexRef.current), true);
      }
    },
    [applyOffset, next, offsetFor, prev],
  );

  const onClickCapture = useCallback((event: MouseEvent<HTMLDivElement>) => {
    if (suppressClick.current) {
      event.preventDefault();
      event.stopPropagation();
    }
  }, []);

  const onKeyDown = useCallback(
    (event: KeyboardEvent<HTMLDivElement>) => {
      if (event.key === "ArrowRight") {
        event.preventDefault();
        next(true);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        prev(true);
      } else if (event.key === "Home") {
        event.preventDefault();
        goTo(0);
      } else if (event.key === "End") {
        event.preventDefault();
        goTo(count - 1);
      }
    },
    [count, goTo, next, prev],
  );

  return {
    index,
    status,
    trackRef,
    viewportRef,
    setPaused,
    goTo,
    next,
    prev,
    dragHandlers: {
      onPointerDown,
      onPointerMove,
      onPointerUp: endDrag,
      onPointerCancel: endDrag,
      onClickCapture,
      onKeyDown,
    },
  };
}
