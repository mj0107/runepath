import { regionName } from "@/app/ui";
import previews from "@/content/glossary/en/previews.json";
import type { Guide, Sky, Profile } from "@/content/guides/types";
import { publishedGuides } from "@/app/published-guides";
import { roster } from "@/app/catalog";
import powers from "@/content/glossary/en/powers.json";
import cards from "@/content/glossary/en/cards.json";
import { championNames } from "../i18n";
import { notFound } from "next/navigation";

type Copy = {
  sourceVersion: string;
  overview: Guide["overview"];
  tactics: string[][];
  growth: string[][];
  builds: {
    condition: string;
    tip: string;
    reason?: string;
    choices?: {
      note?: string;
      starGuide?: { before: string; after: string };
    }[];
  }[];
  notes: string[];
  powersNote?: string;
  acquisition: string;
  bonus: string[][];
  cardNote?: string;
};
const powerData: Record<
  string,
  { name: string; effect: string; rarity?: string }
> = powers;
export function champion(slug: string) {
  const found = roster.find((c) => publishedGuides[c.id] === slug);
  if (!found) notFound();
  return { ...found, name: championNames[found.id] };
}
export async function loadGuide(slug: string) {
  const hero = champion(slug);
  const [guideModule, copyModule, { sky }, { profile }]: [
    Guide | { default: Guide },
    Copy | { default: Copy },
    { sky: Sky },
    { profile: Profile },
  ] = await Promise.all([
    import(`@/content/guides/${slug}/guide`),
    import(`@/content/guides/${slug}/guide.en.json`),
    import(`@/content/guides/${slug}/game-data`),
    import(`@/content/guides/${slug}/profile`),
  ]);
  const guide = "default" in guideModule ? guideModule.default : guideModule;
  const copy = "default" in copyModule ? copyModule.default : copyModule;
  if (
    copy.sourceVersion !== guide.revision.version ||
    copy.tactics.length !== guide.tactics.length ||
    copy.growth.length !== guide.growth.length ||
    copy.builds.length !== guide.builds.length ||
    copy.notes.length !== guide.powers?.length ||
    guide.powers?.some(
      (power, i) =>
        Boolean(power.note.trim()) !== Boolean(copy.notes[i]?.trim()),
    ) ||
    copy.bonus.length !== sky.nodes.length - sky.powers.length ||
    guide.builds.some((build, index) => {
      const row = copy.builds[index];
      return (
        !row.tip ||
        (build.stage && !row.reason) ||
        build.choices?.some(
          (choice, i) =>
            (choice.note && !row.choices?.[i]?.note) ||
            (choice.starGuide && !row.choices?.[i]?.starGuide),
        )
      );
    })
  )
    throw Error("Stale or incomplete English guide: " + slug);
  const stars = sky.powers.map(
    ([id]) => [id, powerData[id].name, powerData[id].effect] as const,
  );
  const localized: Sky = {
    ...sky,
    powers: stars,
    nodes: sky.nodes.map((node, i) => {
      const [name, effect] =
        i < stars.length ? stars[i].slice(1) : copy.bonus[i - stars.length];
      return { ...node, name, effect };
    }),
  };
  const translated: Guide = {
    ...guide,
    overview: copy.overview,
    tactics: copy.tactics,
    growth: copy.growth.map(([label, text], i) => {
      const match = /^([1-6])성 (.+)$/.exec(guide.growth[i][0]);
      if (match) {
        const index = Number(match[1]) - 1;
        if (sky.powers[index]?.[1] === match[2])
          return [match[1] + "★ " + stars[index][1], text];
      }
      return [label, text];
    }),
    acquisition: copy.acquisition,
    acquisitionTitle:
      slug === "fiddlesticks" ? "Alternative relics" : "Relic build sources",
    powersNote: copy.powersNote,
    powers: guide.powers?.map((p, i) => ({
      ...p,
      name: powerData[p.id].name,
      effect: powerData[p.id].effect,
      note: copy.notes[i],
    })),
    builds: guide.builds.map((b, i) => {
      const row = copy.builds[i];
      return {
        ...b,
        title: "Build " + (i + 1),
        condition: row.condition,
        tip: row.tip,
        stage: b.stage && { ...b.stage, reason: row.reason ?? "" },
        rune: b.rune && { ...b.rune, ...powerData[b.rune.id] },
        choices: b.choices?.map((choice, j) => {
          const c = row.choices?.[j];
          return {
            ...choice,
            note: c?.note,
            starGuide:
              choice.starGuide && c?.starGuide
                ? {
                    ...c.starGuide,
                    star: choice.starGuide.star,
                    beforeLabel: "Before " + choice.starGuide.star + "★",
                  }
                : undefined,
          };
        }),
      };
    }),
  };
  const styles: Record<string, string> = {
    공격형: "Aggro",
    방어형: "Control",
    밸런스: "Balanced",
    콤보: "Combo",
    특수: "Unique",
  };
  const englishProfile: Profile = {
    ...profile,
    name: hero.name,
    title: regionName(hero.region),
    style: styles[profile.style],
    cardNote: copy.cardNote,
    aliases: undefined,
    preview: profile.preview.map(({ id, label }) => {
      const alt = previews[id as keyof typeof previews];
      return { id, alt, label: label ? alt.split(" / ")[0] : undefined };
    }),
    cards: Object.fromEntries(
      Object.values(profile.cards).flatMap(({ id }) => {
        const card = cards[id as keyof typeof cards];
        return card ? [[card.name, { id, description: card.effect }]] : [];
      }),
    ),
  };
  return { guide: translated, sky: localized, profile: englishProfile };
}
