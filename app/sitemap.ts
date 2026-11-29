import type { MetadataRoute } from "next";
import { PHILOSOPHERS } from "@/lib/content/philosophers";
import { AXES } from "@/lib/content/axes";
import { SITE } from "@/lib/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/intro",
    "/problem",
    "/philosophers",
    "/comparisons",
    "/map",
    "/glossary",
    "/references",
    "/conclusion",
  ];

  const now = new Date();

  return [
    ...staticRoutes.map((route) => ({
      url: `${SITE.baseUrl}${route}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: route === "" ? 1 : 0.8,
    })),
    ...AXES.map((axis) => ({
      url: `${SITE.baseUrl}/axis/${axis.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.9,
    })),
    ...PHILOSOPHERS.map((philosopher) => ({
      url: `${SITE.baseUrl}/philosophers/${philosopher.slug}`,
      lastModified: now,
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
  ];
}
