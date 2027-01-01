import { sharedBonuses } from "@/content/guides/shared-bonuses";
import names from "@/content/glossary/en/champions.json";
import { roster, type CatalogChampion } from "@/app/catalog";
import { publishedGuides } from "@/app/published-guides";
import type { Profile } from "@/content/guides/types";

type ProfileModule = {
  profile: Pick<Profile, "difficulty" | "style">;
};

export async function getCatalogChampions(
  en = false,
): Promise<CatalogChampion[]> {
  return Promise.all(
    roster.map(async (champion): Promise<CatalogChampion> => {
      const slug = publishedGuides[champion.id];
      if (!slug) {
        return { ...champion, difficulty: 2, style: "" };
      }

      const { profile }: ProfileModule = await import(
        `../content/guides/${slug}/profile`
      );

      return {
        ...champion,
        name: en ? names[champion.id as keyof typeof names] : champion.name,
        alternateName: en
          ? champion.name
          : names[champion.id as keyof typeof names],
        slug,
        bonuses: sharedBonuses[slug] ?? [],
        difficulty: profile.difficulty,
        style: profile.style,
      };
    }),
  );
}
