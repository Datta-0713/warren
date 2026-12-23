"use client";

import { createContext, useContext } from "react";

export type UIState = {
  openMenu: () => void;
  closeMenu: () => void;
  openSubscribe: () => void;
};

export const UIContext = createContext<UIState | null>(null);

/** Access the shell's overlay controls (menu, subscribe dialog). */
export function useUI(): UIState {
  const ctx = useContext(UIContext);
  if (!ctx) throw new Error("useUI must be used inside <SiteShell>");
  return ctx;
}
