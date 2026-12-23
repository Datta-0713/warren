import type { Metadata } from "next";
import { SITE_ORIGIN, site } from "./data/site";

type PageMetaInput = {
  title: string;
  description: string;
  /** Route path without the origin, e.g. "/work" or "/work/bengaluru-city-library". */
  path: string;
  /** Use the bare title (no "— Morrow Architects" suffix). */
  absoluteTitle?: boolean;
  /** Open Graph type; articles use "article". */
  type?: "website" | "article";
  /** Path of a specific OG image, if not the default card. */
  image?: string;
};

/** Builds consistent per-page metadata: title, description, canonical and Open Graph. */
export function pageMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
  type = "website",
  image = "/og.png",
}: PageMetaInput): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} — ${site.name}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      locale: "en_IN",
      url: path,
      siteName: site.name,
      title: fullTitle,
      description,
      images: [{ url: image, width: 1200, height: 630, alt: `${site.name} — ${site.tagline}` }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image],
    },
  };
}

/** Absolute URL for a route path. */
export function absUrl(path: string): string {
  return `${SITE_ORIGIN}${path === "/" ? "" : path}`;
}
