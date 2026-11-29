import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

const allowSite = {
  allow: "/" as const,
  disallow: ["/api/", "/_next/"] as string[],
};

/**
 * Crawl policy: open indexable pages to search + AI citation bots.
 * Binaries (/pc/, /updates/, .apk) stay downloadable but are not listed in the sitemap.
 */
export default function robots(): MetadataRoute.Robots {
  const host = new URL(SITE_URL).host;

  return {
    rules: [
      {
        userAgent: "*",
        ...allowSite,
      },
      // Search engines
      { userAgent: "Googlebot", ...allowSite },
      { userAgent: "Googlebot-Image", allow: "/" },
      { userAgent: "Bingbot", ...allowSite },
      { userAgent: "DuckDuckBot", ...allowSite },
      { userAgent: "Slurp", ...allowSite },
      { userAgent: "Baiduspider", ...allowSite },
      { userAgent: "Yandex", ...allowSite },
      // AI / citation crawlers (AEO foundations)
      { userAgent: "GPTBot", ...allowSite },
      { userAgent: "ChatGPT-User", ...allowSite },
      { userAgent: "OAI-SearchBot", ...allowSite },
      { userAgent: "ClaudeBot", ...allowSite },
      { userAgent: "anthropic-ai", ...allowSite },
      { userAgent: "PerplexityBot", ...allowSite },
      { userAgent: "Google-Extended", ...allowSite },
      { userAgent: "Applebot-Extended", ...allowSite },
      { userAgent: "cohere-ai", ...allowSite },
      { userAgent: "meta-externalagent", ...allowSite },
      // Noisy scrapers — keep bandwidth for real crawlers
      { userAgent: "Bytespider", disallow: "/" },
      { userAgent: "CCBot", disallow: "/" },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host,
  };
}
