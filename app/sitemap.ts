import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

// /privacy and /terms are deliberately left out while they are noindex
// placeholders. Add them here once they contain the real text.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: `${siteUrl}/`,
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
