import type { MetadataRoute } from "next";
import { SITEMAP_ENTRIES, absoluteSitemapUrl } from "@/lib/sitemap-entries";

export const dynamic = "force-static";

/**
 * Primary XML sitemap for Google / Bing / IndexNow.
 * Includes image extensions for brand assets on key marketing URLs.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return SITEMAP_ENTRIES.map((entry) => ({
    url: absoluteSitemapUrl(entry.path),
    lastModified: new Date(`${entry.lastModified}T12:00:00.000Z`),
    changeFrequency: entry.changeFrequency,
    priority: entry.priority,
    ...(entry.images?.length ? { images: entry.images } : {}),
  }));
}
