import type { Guide, Profile, Build, Reference } from "./types";
import { sources } from "@/content/sources";
import { relics } from "@/content/glossary/relics";
import items from "@/content/glossary/items.generated.json";
import powers from "@/content/glossary/powers.generated.json";
import { roster } from "@/app/catalog";

type Slots = Build["slots"];
type PowerId = keyof typeof powers;
type Recommendation = {
  slots: Slots;
  choices?: Build["choices"];
  rune?: { id: PowerId; required?: boolean };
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
    relicGuide: {
      title: string;
      url: string;
      builds: Record<string, string[]>;
    };
    regional?: Reference;
    cardSet: Reference;
  },
): Guide {
  const strategy = refs.regional
    ? [refs.regional, refs.relicGuide]
    : [refs.relicGuide];
  const anchors = Object.keys(refs.relicGuide.builds);
  const hasRune = content.builds.some((build) => build.rune);
  return {
    ...content,
    references: {
      overview: [refs.cardSet, refs.wiki, ...strategy],
      growth: [sources.riotPowers, sources.riotItems, refs.wiki],
      acquisition: [
        sources.riotRelics,
        ...(hasRune ? [sources.riotPowers] : []),
        ...strategy,
      ],
    },
    builds: content.builds.map((build, index) => ({
      ...build,
      rune: build.rune
        ? {
            id: build.rune.id,
            name: powers[build.rune.id].name,
            effect: powers[build.rune.id].effect,
            required: Boolean(build.rune.required),
          }
        : undefined,
      id: "build-" + index,
      condition: [
        build.condition.replace("유물 슬롯 3개", "").replace(/ ?\/ $/, "") ||
          (/(?:^|-)3-star(?:-|$)/.test(anchors[index]) ? "3성" : ""),
        ...(["Epic", "Rare", "Common"] as const).map((rarity) => {
          const count = build.slots.filter(
            (slot) => relics[slot].rarity === rarity,
          ).length;
          const label = { Epic: "서사급", Rare: "희귀급", Common: "일반급" }[
            rarity
          ];
          return count ? label + " " + count + "개" : "";
        }),
        ...(build.choices ?? []).map(
          (choice) =>
            `선택 ${choice.pick}개${choice.repeatable ? "(중복 가능)" : ""}`,
        ),
      ]
        .filter(Boolean)
        .join(" / "),
      sources: [
        {
          title: refs.relicGuide.title,
          url: refs.relicGuide.url + "#build-" + anchors[index],
        },
      ],
    })),
    acquisitionTitle: "추천 조합의 출처와 편집 기준",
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
