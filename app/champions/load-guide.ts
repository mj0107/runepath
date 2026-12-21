import { cache } from "react";
import { notFound } from "next/navigation";
import type { Guide, Profile, Sky } from "@/content/guides/types";
import { publishedGuides } from "@/app/published-guides";

const slugs = new Set(Object.values(publishedGuides));

export const loadGuide = cache(async (slug: string) => {
  if (!slugs.has(slug)) notFound();

  const [data, { sky }, { profile }]: [
    Guide | { default: Guide },
    { sky: Sky },
    { profile: Profile },
  ] = await Promise.all([
    import(`@/content/guides/${slug}/guide`),
    import(`@/content/guides/${slug}/game-data`),
    import(`@/content/guides/${slug}/profile`),
  ]);
  return { guide: "default" in data ? data.default : data, sky, profile };
});
