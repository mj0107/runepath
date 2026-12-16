import type { Guide, Profile, Build, Reference } from "./types";
import { sources } from "@/content/sources";
import { relics } from "@/content/glossary/relics";
import items from "@/content/glossary/items.generated.json";
import { roster } from "@/app/catalog";

type Slots = Build["slots"];
type Recommendation = {
  slots: Slots;
  title: string;
  condition: string;
  tip: string;
};
type Editorial = {
  revision: Guide["revision"];
  overview: Guide["overview"];
  tactics: Guide["tactics"];
  growth: Guide["growth"];
  builds: readonly Recommendation[];
  acquisition: string;
};

export function edition(
  content: Editorial,
  refs: {
    wiki: Reference;
    relicGuide: Reference;
    regional?: Reference;
    cardSet: Reference;
  },
): Guide {
  const strategy = refs.regional
    ? [refs.regional, refs.relicGuide]
    : [refs.relicGuide];
  return {
    ...content,
    references: {
      overview: [refs.cardSet, refs.wiki, ...strategy],
      growth: [sources.riotPowers, sources.riotItems, refs.wiki],
      acquisition: [sources.riotRelics, ...strategy],
    },
    builds: content.builds.map((build, index) => ({
      ...build,
      id: "build-" + index,
      sources: [refs.relicGuide],
    })),
    acquisitionTitle: "유물 교체와 운영",
  };
}

export function championProfile(
  settings: Omit<Profile, "name" | "region" | "crop" | "title">,
): Profile {
  const champion = roster.find((c) => c.id === settings.preview[0].id);
  if (!champion) throw Error("Missing champion " + settings.slug);
  return {
    ...settings,
    name: champion.name,
    region: champion.icons[0],
    title: champion.region,
    crop: "scale-[1.35] origin-top",
    focus: champion.focus,
  };
}

export function bonusEffect(
  ...ids: (keyof typeof relics | keyof typeof items)[]
) {
  const entries = { ...relics, ...items };
  return ids
    .map((id) => entries[id].name + "\n" + entries[id].effect)
    .join("\n");
}
