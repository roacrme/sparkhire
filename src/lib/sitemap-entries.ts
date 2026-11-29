import { SITE_URL } from "@/lib/site";

/**
 * Sitemap inventory — one canonical URL per indexable page.
 * lastModified is the last meaningful content change (not build time),
 * so Google does not see every redeploy as a full-site rewrite.
 */
export type SitemapEntry = {
  path: string;
  /** ISO date of last real content/product update for this URL */
  lastModified: string;
  changeFrequency: "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";
  /** 0.0–1.0 relative importance within this site */
  priority: number;
  /** Absolute image URLs to surface in the image sitemap extension */
  images?: string[];
};

const asset = (path: string) => `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;

/** Shared brand / OG images referenced from multiple pages. */
export const SITEMAP_BRAND_IMAGES = [
  asset("/og.jpg"),
  asset("/brand-logo.png"),
  asset("/logo.png"),
  asset("/icon-512.png"),
] as const;

/**
 * Keep paths in trailing-slash form to match next.config trailingSlash: true
 * and live canonical tags.
 */
export const SITEMAP_ENTRIES: SitemapEntry[] = [
  {
    path: "/",
    lastModified: "2026-11-29",
    changeFrequency: "weekly",
    priority: 1,
    images: [...SITEMAP_BRAND_IMAGES],
  },
  {
    path: "/download/",
    lastModified: "2026-11-29",
    changeFrequency: "daily",
    priority: 0.98,
    images: [asset("/og.jpg"), asset("/brand-logo.png"), asset("/icon-512.png")],
  },
  {
    path: "/sparkvault/",
    lastModified: "2026-11-21",
    changeFrequency: "weekly",
    priority: 0.9,
    images: [asset("/og.jpg"), asset("/brand-logo.png")],
  },
  {
    path: "/guides/earn-money-idle-computer/",
    lastModified: "2026-11-21",
    changeFrequency: "monthly",
    priority: 0.88,
    images: [asset("/og.jpg")],
  },
  {
    path: "/about/",
    lastModified: "2026-11-29",
    changeFrequency: "monthly",
    priority: 0.78,
    images: [asset("/brand-logo.png")],
  },
  {
    path: "/press/",
    lastModified: "2026-11-29",
    changeFrequency: "monthly",
    priority: 0.72,
    images: [...SITEMAP_BRAND_IMAGES],
  },
  {
    path: "/support/",
    lastModified: "2026-11-29",
    changeFrequency: "monthly",
    priority: 0.68,
  },
  {
    path: "/privacy/",
    lastModified: "2026-11-29",
    changeFrequency: "yearly",
    priority: 0.3,
  },
  {
    path: "/terms/",
    lastModified: "2026-11-29",
    changeFrequency: "yearly",
    priority: 0.3,
  },
];

export function absoluteSitemapUrl(path: string): string {
  if (path === "/") return `${SITE_URL}/`;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}
