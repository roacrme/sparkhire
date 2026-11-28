import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

type Entry = {
  path: string;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority: number;
};

const entries: Entry[] = [
  { path: "/", changeFrequency: "weekly", priority: 1 },
  { path: "/download/", changeFrequency: "weekly", priority: 0.95 },
  { path: "/sparkvault/", changeFrequency: "weekly", priority: 0.9 },
  { path: "/guides/earn-money-idle-computer/", changeFrequency: "monthly", priority: 0.85 },
  { path: "/about/", changeFrequency: "monthly", priority: 0.75 },
  { path: "/press/", changeFrequency: "monthly", priority: 0.7 },
  { path: "/support/", changeFrequency: "monthly", priority: 0.65 },
  { path: "/privacy/", changeFrequency: "yearly", priority: 0.35 },
  { path: "/terms/", changeFrequency: "yearly", priority: 0.35 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return entries.map((e) => ({
    url: `${SITE_URL}${e.path}`,
    lastModified: now,
    changeFrequency: e.changeFrequency,
    priority: e.priority,
  }));
}
