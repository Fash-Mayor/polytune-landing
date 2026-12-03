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
    categories: ["education", "music"],
    icons: [
      {
        src: "/PolyTuneLogo2.png",
        sizes: "149x153",
        type: "image/png",
      },
      {
        src: "/PolyTuneLogo.png",
        sizes: "222x265",
        type: "image/png",
      },
    ],
  };
}
