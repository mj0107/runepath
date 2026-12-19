import { roster, type CatalogChampion } from "@/app/catalog";
import { publishedGuides } from "@/app/published-guides";
import type { Profile } from "@/content/guides/types";

type ProfileModule = {
  profile: Pick<Profile, "difficulty" | "style">;
};

export async function getCatalogChampions(): Promise<CatalogChampion[]> {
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
        slug,
        difficulty: profile.difficulty,
        style: profile.style,
      };
    }),
  );
}
