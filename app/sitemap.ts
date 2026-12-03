import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/site";
import { languages } from "@/lib/languages";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const languageEntries: MetadataRoute.Sitemap = languages.map((lang) => ({
    url: absoluteUrl(`/learn/${lang.slug}`),
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  return [
    {
      url: absoluteUrl("/"),
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
    },
    ...languageEntries,
    {
      url: absoluteUrl("/llms.txt"),
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.6,
    },
    {
      url: absoluteUrl("/privacy"),
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.3,
    },
    {
      url: absoluteUrl("/terms"),
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.3,
    },
  ];
}
