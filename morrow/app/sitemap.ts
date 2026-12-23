import type { MetadataRoute } from "next";
import { SITE_ORIGIN } from "@/lib/data/site";
import { projects } from "@/lib/data/projects";
import { news } from "@/lib/data/news";

const lastModified = new Date();

/** Every public route, including project and article detail pages. */
export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: { path: string; priority: number; freq: "weekly" | "monthly" | "yearly" }[] = [
    { path: "/", priority: 1, freq: "weekly" },
    { path: "/work", priority: 0.9, freq: "monthly" },
    { path: "/practice", priority: 0.8, freq: "monthly" },
    { path: "/people", priority: 0.7, freq: "monthly" },
    { path: "/news", priority: 0.8, freq: "weekly" },
    { path: "/news/perspectives", priority: 0.8, freq: "weekly" },
    { path: "/careers", priority: 0.6, freq: "monthly" },
    { path: "/contact", priority: 0.6, freq: "yearly" },
    { path: "/search", priority: 0.3, freq: "yearly" },
    { path: "/credits", priority: 0.2, freq: "yearly" },
    { path: "/info/privacy", priority: 0.2, freq: "yearly" },
    { path: "/info/supplier-code-of-conduct", priority: 0.2, freq: "yearly" },
  ];

  return [
    ...staticRoutes.map((route) => ({
      url: `${SITE_ORIGIN}${route.path}`,
      lastModified,
      changeFrequency: route.freq,
      priority: route.priority,
    })),
    ...projects.map((project) => ({
      url: `${SITE_ORIGIN}/work/${project.slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...news.map((article) => ({
      url: `${SITE_ORIGIN}/news/${article.slug}`,
      lastModified: new Date(article.date),
      changeFrequency: "yearly" as const,
      priority: 0.5,
    })),
  ];
}
