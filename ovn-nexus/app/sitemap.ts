import type { MetadataRoute } from "next";
import { getAllEditions } from "@/lib/bulletin";
import { getAllModules } from "@/lib/education/loader";
import { SITE_URL as SITE } from "@/lib/structured-data";

export default function sitemap(): MetadataRoute.Sitemap {
  const editions = getAllEditions();

  const staticEntries: MetadataRoute.Sitemap = [
    { url: `${SITE}/`, changeFrequency: "weekly", priority: 1.0 },
    { url: `${SITE}/for-dentists`, lastModified: "2026-09-13", changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE}/for-dentists/guide`, lastModified: "2026-09-13", changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE}/for-dentists/coding`, lastModified: "2026-11-18", changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE}/science`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE}/education`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE}/ce`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE}/blog`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE}/about`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE}/for-hygienists`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE}/hygienists-first`, lastModified: "2026-09-14", changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE}/privacy`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${SITE}/terms`, changeFrequency: "yearly", priority: 0.3 },
  ];

  const blogEntries: MetadataRoute.Sitemap = editions.map((e) => ({
    url: `${SITE}/blog/${e.slug}`,
    lastModified: e.published_at,
    changeFrequency: "yearly" as const,
    priority: 0.7,
  }));

  const moduleEntries: MetadataRoute.Sitemap = getAllModules().map((module) => ({
    url: `${SITE}/education/${module.slug}`,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticEntries, ...moduleEntries, ...blogEntries];
}
