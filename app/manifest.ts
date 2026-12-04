import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.title,
    short_name: site.name,
    description: site.shortDescription,
    start_url: "/",
    display: "standalone",
    background_color: site.themeColor,
    theme_color: site.accent,
    categories: ["education", "language learning", "music", "learn japanese", "learn korean", "learn chinese", "learn french", "learn spanish", "learn german", "learn italian", "learn russian", "learn portuguese", "learn dutch", "learn swedish", "learn norwegian", "learn danish", "learn finnish", "learn polish", "learn greek", "learn turkish", "learn hebrew", "learn arabic", "learn hindi", "learn bengali", "learn marathi", "learn urdu", "learn telugu", "learn tamil", "learn kannada", "learn malayalam", "learn punjabi", "learn gujarati", "learn marwari", "learn sinhala", "learn nepali", "learn burmese", "learn thai", "learn vietnamese", "learn tagalog", "learn indonesian", "learn malay"],
    icons: [
      {
        src: "/icon.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/apple-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
