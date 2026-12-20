import type { MetadataRoute } from "next";
import { publishedGuides } from "./published-guides";
import { siteOrigin } from "./site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteOrigin },
    { url: `${siteOrigin}/relics` },
    { url: `${siteOrigin}/updates` },
    ...Object.values(publishedGuides).map((slug) => ({
      url: `${siteOrigin}/champions/${slug}`,
    })),
  ];
}
