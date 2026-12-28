import type { Guide, Profile, Build, Reference } from "./types";
import { sources } from "@/content/sources";
import { relics } from "@/content/glossary/relics";
import items from "@/content/glossary/items.generated.json";
import powers from "@/content/glossary/powers.generated.json";
import { roster } from "@/app/catalog";

type Slots = Build["slots"];
type PowerId = keyof typeof powers;
type Recommendation = {
  priority: Build["priority"];
  slots: Slots;
  stage?: Build["stage"];
  additionalSources?: readonly Reference[];
  communitySources?: readonly Reference[];
  alternateSource?: { anchor: string; star: number };
  choices?: Build["choices"];
  rune?: { id: PowerId; required?: boolean };
  title: string;
  zoeTip?: string;
  zoeEvidence?: Build["zoeEvidence"];
  adventures?: Build["adventures"];
  condition: string;
  tip: string;
};
const DEFAULT_ACQUISITION =
  "유물 조합은 RuneterraRelics에서 참고했고 운영과 육성 순서는 패치 데이터와 공략을 대조해 정리했습니다.";

type Editorial = {
  revision: Guide["revision"];
  overview: Guide["overview"];
  tactics: Guide["tactics"];
  growth: Guide["growth"];
  builds: readonly Recommendation[];
  acquisition?: string;
  powers?: Guide["powers"];
  tooltipPowers?: Guide["tooltipPowers"];
  powersNote?: Guide["powersNote"];
  powerRefs?: readonly Reference[];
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
  let relicGuideIndex = 0;
  const hasRune = content.builds.some((build) => build.rune);
  return {
    ...content,
    acquisition: content.acquisition ?? DEFAULT_ACQUISITION,
    references: {
      overview: [refs.cardSet, refs.wiki, ...strategy],
      growth: [sources.riotPowers, sources.riotItems, refs.wiki],
      acquisition: [
        sources.riotRelics,
        ...(hasRune ? [sources.riotPowers] : []),
        ...strategy,
      ],
      ...(content.powerRefs && { powers: content.powerRefs }),
    },
    builds: content.builds.map((recommendation, index) => {
      const { communitySources, additionalSources, alternateSource, ...build } = recommendation;
      const anchor = communitySources ? "" : anchors[relicGuideIndex++];
      const primarySources = communitySources ?? [
        anchor,
        ...(alternateSource ? [alternateSource.anchor] : []),
      ].map((key) => ({
        title: alternateSource
          ? `${refs.relicGuide.title} (${alternateSource.star}성${key === alternateSource.anchor ? " 이전" : ""})`
          : refs.relicGuide.title,
        url: refs.relicGuide.url + "#build-" + key,
      }));
      const starCondition =
        build.condition.replace("유물 슬롯 3개", "").replace(/ ?\/ $/, "") ||
        (/(?:^|-)3-star(?:-|$)/.test(anchor) ? "3성" : "");
      return {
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
        condition: /^\d+성$/.test(starCondition)
          ? starCondition + " 기준"
          : starCondition,
        sources: [...primarySources, ...(additionalSources ?? [])],
      };
    }),
    acquisitionTitle: "유물 조합 출처",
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
