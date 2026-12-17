import { roster, type CatalogChampion } from "@/app/catalog";
import { publishedGuides } from "@/app/published-guides";
import type { Profile } from "@/content/guides/types";

type ProfileModule = {
  profile: Pick<Profile, "difficulty" | "style">;
};

export async function getCatalogChampions(): Promise<CatalogChampion[]> {
  const enriched: CatalogChampion[] = [];

  for (const champion of roster) {
    const slug = publishedGuides[champion.id];
    if (!slug) {
      enriched.push({
        ...champion,
        difficulty: 2,
        style: "",
      });
      continue;
    }

    const profileMod: ProfileModule = await import(
      `../content/guides/${slug}/profile`
    );

    enriched.push({
      ...champion,
      slug,
      difficulty: profileMod.profile.difficulty,
      style: profileMod.profile.style,
    });
  }

  return enriched;
}
