import type { MetadataRoute } from "next";
import { pages } from "@/lib/seo";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: site.url, lastModified: now, changeFrequency: "weekly", priority: 1 },
    ...pages.services.map((p) => ({ url: `${site.url}${p.path}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.9 })),
    ...pages.work.map((p) => ({ url: `${site.url}${p.path}`, lastModified: now, changeFrequency: "monthly" as const, priority: 0.8 })),
  ];
}
