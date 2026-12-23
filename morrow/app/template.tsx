import type { ReactNode } from "react";

/**
 * Re-mounts on every navigation, so each route change plays the light
 * opacity + rise entrance defined by `.pageEnter` in globals.css.
 */
export default function Template({ children }: { children: ReactNode }) {
  return <div className="pageEnter">{children}</div>;
}
