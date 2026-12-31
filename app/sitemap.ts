import type { MetadataRoute } from "next";
import type { Guide } from "@/content/guides/types";
import { updates } from "@/content/updates";
import { publishedGuides } from "./published-guides";
import { localizedDate, localizedUrls } from "./site";

function entries(path: string, date: string) {
  const { languages } = localizedUrls(path);
  return (["ko", "en"] as const).map((locale) => ({
    url: languages[locale],
    lastModified: localizedDate(date, locale === "en"),
    alternates: { languages },
  }));
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const guides = await Promise.all(
    Object.values(publishedGuides).map(async (slug) => {
      const data: Guide | { default: Guide } = await import(
        `@/content/guides/${slug}/guide`
      );
      const guide = "default" in data ? data.default : data;
      return entries("/champions/" + slug, guide.revision.reviewedAt);
    }),
  );
  return [
    ...entries("/", "2026-12-21"),
    ...entries("/relics", "2026-12-21"),
    ...entries("/adventures", updates[0].date),
    ...entries("/adventures/zoe", updates[0].date),
    ...entries("/beginner", "2027-01-01"),
    ...entries("/updates", updates[0].date),
    ...guides.flat(),
  ];
}
