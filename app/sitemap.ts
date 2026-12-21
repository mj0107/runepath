import type { MetadataRoute } from "next";
import { publishedGuides } from "./published-guides";
import { siteOrigin } from "./site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/relics",
    "/updates",
    ...Object.values(publishedGuides).map((slug) => "/champions/" + slug),
  ];
  return paths.flatMap((path) => {
    const languages = {
      ko: siteOrigin + path,
      en: siteOrigin + "/en" + (path === "/" ? "" : path),
    };
    return Object.values(languages).map((url) => ({
      url,
      alternates: { languages },
    }));
  });
}
