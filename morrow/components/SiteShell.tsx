"use client";

import { useCallback, useEffect, useMemo, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { lockScroll, unlockScroll } from "@/lib/scrollLock";
import { UIContext, type UIState } from "./UIContext";
import { SmoothScroll } from "./SmoothScroll";
import { RevealController } from "./RevealController";
import { Preloader } from "./Preloader";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { MenuOverlay } from "./MenuOverlay";
import { SubscribeDialog } from "./SubscribeDialog";

/**
 * Client shell shared by every route: smooth scrolling, preloader, fixed
 * header, menu overlay, subscribe dialog and footer around the page content.
 */
export function SiteShell({ children }: { children: ReactNode }) {
  const pathname = usePathname() ?? "/";

  const [menuOpen, setMenuOpen] = useState(false);
  const [subscribeOpen, setSubscribeOpen] = useState(false);
  const [ready, setReady] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);

  // Close overlays whenever the route changes (state adjustment during render).
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setMenuOpen(false);
    setSubscribeOpen(false);
  }

  const openMenu = useCallback(() => setMenuOpen(true), []);
  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const openSubscribe = useCallback(() => {
    setMenuOpen(false);
    setSubscribeOpen(true);
  }, []);
  const closeSubscribe = useCallback(() => setSubscribeOpen(false), []);

  // Lock page scroll while an overlay is open.
  useEffect(() => {
    if (!menuOpen && !subscribeOpen) return;
    lockScroll();
    return () => unlockScroll();
  }, [menuOpen, subscribeOpen]);

  const onPreloaderDone = useCallback(() => setReady(true), []);

  const value = useMemo<UIState>(
    () => ({ openMenu, closeMenu, openSubscribe }),
    [openMenu, closeMenu, openSubscribe],
  );

  return (
    <UIContext.Provider value={value}>
      <a className="skipLink" href="#main">
        Skip to content
      </a>
      <SmoothScroll />
      <RevealController ready={ready} />
      <Preloader onDone={onPreloaderDone} />
      <Header menuOpen={menuOpen} />
      <main id="main" tabIndex={-1}>
        {children}
      </main>
      <Footer />
      <MenuOverlay open={menuOpen} />
      <SubscribeDialog open={subscribeOpen} onClose={closeSubscribe} />
    </UIContext.Provider>
  );
}
