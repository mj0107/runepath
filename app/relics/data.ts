import { roster } from "@/app/catalog";
import { publishedGuides } from "@/app/published-guides";
import { relics } from "@/content/glossary/relics";
import type { Build } from "@/content/guides/types";
import type {
  RelicBuildSummary,
  RelicEntry,
  RelicRarity,
} from "./helpers";

type GuideModule = {
  builds?: readonly Build[];
  default?: { builds: readonly Build[] };
};

export async function getRelicDirectory(): Promise<{
  items: RelicEntry[];
  relicNames: Record<string, string>;
}> {
  const map = new Map<string, RelicEntry>();
  const relicNames: Record<string, string> = {};

  for (const [id, data] of Object.entries(relics)) {
    relicNames[id] = data.name;
    map.set(id, {
      id,
      name: data.name,
      effect: data.effect,
      rarity: data.rarity as RelicRarity,
      champions: [],
    });
  }

  for (const champion of roster) {
    const slug = publishedGuides[champion.id];
    if (!slug) continue;

    const mod = (await import(
      `../../content/guides/${slug}/guide`
    )) as GuideModule;
    const builds = mod.builds ?? mod.default?.builds ?? [];

    const profile = {
      id: champion.id,
      slug,
      name: champion.name,
      region: champion.region,
      focus: champion.focus,
    };
    const perRelicBuilds = new Map<string, RelicBuildSummary[]>();
    for (const build of builds) {
      const counts = new Map<string, number>();
      for (const slotId of build.slots) {
        counts.set(slotId, (counts.get(slotId) ?? 0) + 1);
      }
      const summary = {
        title: build.title,
        condition: build.condition,
        slots: build.slots,
        count: 1,
      };
      for (const [relicId, count] of counts) {
        const list = perRelicBuilds.get(relicId) ?? [];
        list.push(count === 1 ? summary : { ...summary, count });
        perRelicBuilds.set(relicId, list);
      }
      for (const group of build.choices ?? []) {
        for (const relicId of group.options) {
          if (counts.has(relicId)) continue;
          const list = perRelicBuilds.get(relicId) ?? [];
          list.push({
            ...summary,
            slots: [...build.slots, relicId],
            choice: { pick: group.pick, repeatable: group.repeatable },
          });
          perRelicBuilds.set(relicId, list);
        }
      }
    }

    for (const [relicId, championBuilds] of perRelicBuilds) {
      const entry = map.get(relicId);
      if (!entry) continue;
      entry.champions.push({
        champion: profile,
        builds: championBuilds,
      });
    }
  }

  const items = [...map.values()]
    .map((entry) => ({
      ...entry,
      champions: [...entry.champions].sort((a, b) =>
        a.champion.name.localeCompare(b.champion.name, "ko"),
      ),
    }))
    .sort(
      (a, b) =>
        b.champions.length - a.champions.length ||
        a.name.localeCompare(b.name, "ko"),
    );

  return { items, relicNames };
}
