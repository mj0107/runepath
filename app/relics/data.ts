import english from "@/content/glossary/en/relics.json";
import { championNames } from "@/app/en/i18n";
import { regionName } from "@/app/ui";
import { roster } from "@/app/catalog";
import { publishedGuides } from "@/app/published-guides";
import { relics } from "@/content/glossary/relics";
import { rankedBuilds, type Build } from "@/content/guides/types";
import type { RelicBuildSummary, RelicEntry, RelicRarity } from "./helpers";

type GuideModule = {
  builds?: readonly Build[];
  default?: { builds: readonly Build[] };
};

export async function getChampionBuilds(en: boolean) {
  return Promise.all(
    roster.map(async (champion) => {
      const slug = publishedGuides[champion.id];
      if (!slug) return null;

      const mod: GuideModule = await import(
        `../../content/guides/${slug}/guide`
      );
      const builds = mod.builds ?? mod.default?.builds ?? [];
      if (!en) return { champion, slug, builds };
      const {
        default: copy,
      }: { default: { builds: { condition: string; tip: string; zoeTip?: string }[] } } =
        await import(`../../content/guides/${slug}/guide.en.json`);
      return {
        champion,
        slug,
        builds: builds.map((build, i) => ({
          ...build,
          condition: copy.builds[i].condition,
          tip: copy.builds[i].tip,
          zoeTip: copy.builds[i].zoeTip,
        })),
      };
    }),
  );
}

export async function getRelicDirectory(en = false): Promise<{
  items: RelicEntry[];
  relicNames: Record<string, string>;
}> {
  const map = new Map<string, RelicEntry>();
  const relicNames: Record<string, string> = {};

  for (const [id, data] of Object.entries(en ? english : relics)) {
    relicNames[id] = data.name;
    map.set(id, {
      id,
      name: data.name,
      effect: data.effect,
      rarity: data.rarity as RelicRarity,
      champions: [],
    });
  }

  const guides = await getChampionBuilds(en);

  for (const guide of guides) {
    if (!guide) continue;
    const { champion, slug, builds } = guide;
    const profile = {
      id: champion.id,
      slug,
      name: en ? championNames[champion.id] : champion.name,
      region: en ? regionName(champion.region) : champion.region,
      focus: champion.focus,
    };
    const perRelicBuilds = new Map<string, RelicBuildSummary[]>();
    for (const build of rankedBuilds(builds)) {
      const counts = new Map<string, number>();
      for (const slotId of build.slots) {
        counts.set(slotId, (counts.get(slotId) ?? 0) + 1);
      }
      const choices = build.choices ?? [];
      const slotsFor = (selected?: Build["slots"][number]) => [
        ...build.slots,
        ...choices.flatMap(({ options, pick }) => {
          const defaults = options.slice(0, pick);
          if (
            selected &&
            options.includes(selected) &&
            !defaults.includes(selected)
          ) {
            defaults[pick - 1] = selected;
          }
          return defaults;
        }),
      ];
      const summary = {
        condition: build.condition,
        slots: slotsFor(),
        count: 1,
      };
      for (const [relicId, count] of counts) {
        const list = perRelicBuilds.get(relicId) ?? [];
        list.push(count === 1 ? summary : { ...summary, count });
        perRelicBuilds.set(relicId, list);
      }
      for (const group of choices) {
        for (const relicId of group.options) {
          if (counts.has(relicId)) continue;
          const list = perRelicBuilds.get(relicId) ?? [];
          list.push({
            ...summary,
            slots: slotsFor(relicId),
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
