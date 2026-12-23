import type { Metadata, Viewport } from "next";
import { Inter, Inter_Tight } from "next/font/google";
import type { ReactNode } from "react";
import "./globals.css";
import { SiteShell } from "@/components/SiteShell";
import { SITE_ORIGIN, site } from "@/lib/data/site";

/* Inter Tight (display) + Inter (body) — both SIL Open Font License, served by next/font. */
const interTight = Inter_Tight({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-inter-tight",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const defaultTitle = "Morrow Architects — People-first architecture & urban design";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_ORIGIN),
  title: {
    default: defaultTitle,
    template: "%s — Morrow Architects",
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name }],
  creator: site.name,
  publisher: site.name,
  keywords: [
    "Morrow Architects",
    "architecture Bengaluru",
    "urban design Hyderabad",
    "public libraries India",
    "campus architecture",
    "climate responsive architecture India",
    "transit interchange design",
    "civic architecture",
  ],
  category: "architecture",
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: site.name,
    title: defaultTitle,
    description: site.description,
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Morrow Architects — Buildings for everyday life. People-first architecture and urban design.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: site.description,
    images: ["/og.png"],
  },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false, address: false, email: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#FFFFFF",
  colorScheme: "light",
};

/**
 * Runs before first paint:
 *  - always adds `html.js`, which switches the bar-weave and reveal elements
 *    to their animated (closed) state — without JS nothing is ever hidden;
 *  - when the preloader should play (not yet seen this session, motion not
 *    reduced) it flags `<html data-boot>` so a blue curtain covers the page
 *    until the React Preloader takes over.
 */
const bootScript =
  "(function(){var d=document.documentElement;d.classList.add('js');try{if(!sessionStorage.getItem('morrow-preloader')&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){d.dataset.boot='1'}}catch(e){}})();";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN" className={`${interTight.variable} ${inter.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body>
        {/* Without JavaScript the subscribe buttons cannot open the dialog, so
            their labels are swapped for a plain email link note. */}
        <noscript>
          <style>{`.jsOnly{display:none !important}`}</style>
        </noscript>
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
