import type { SourceId } from "@/content/sources";
import type { relics } from "@/content/glossary/relics";
import type { constellation } from "./stars";

export type Reference =
  | SourceId
  | {
      url: string;
      title: string;
      zoeSample?: { players: number; stars: number };
    };
type RelicId = keyof typeof relics;
export type RelicChoice = {
  pick: number;
  options: readonly RelicId[];
  repeatable?: boolean;
  starGuide?: {
    star: number;
    beforeLabel: string;
    before: string;
    after: string;
  };
  note?: string;
};
export type BuildRune = {
  id: string;
  name: string;
  effect: string;
  required: boolean;
};
export type PowerPick = {
  id: string;
  name: string;
  effect: string;
  note: string;
  rarity?: "Common" | "Rare" | "Epic" | "Legendary";
  core?: boolean;
};
const buildPriority = {
  consensus: 0,
  general: 1,
  accessible: 2,
  adventure: 3,
  alternative: 4,
} as const;

export type Build = {
  priority: keyof typeof buildPriority;
  id: string;
  title: string;
  zoeTip?: string;
  zoeEvidence?: "guides" | "guideVideo" | "guide" | "video";
  adventures?: readonly "zoe"[];
  condition: string;
  stage?: {
    star: number;
    before?: boolean;
    reason: string;
  };
  tip: string;
  slots: readonly RelicId[];
  choices?: readonly RelicChoice[];
  rune?: BuildRune;
  sources: readonly Reference[];
};
export function rankedBuilds(builds: readonly Build[]) {
  return [...builds].sort(
    (a, b) => buildPriority[a.priority] - buildPriority[b.priority],
  );
}

export type Profile = {
  slug: string;
  name: string;
  title: string;
  region: string;
  style: string;
  difficulty: 1 | 2 | 3 | 4;
  crop: string;
  focus?: number;
  viewport: readonly [number, number, number, number];
  preview: readonly { id: string; alt: string; label?: string }[];
  cardNote?: string;
  cards: Record<string, { id?: string; description: string }>;
  aliases?: Record<string, string>;
};
export type Guide = {
  revision: { version: string; patch: string; reviewedAt: string };
  references: Record<
    "overview" | "growth" | "acquisition",
    readonly Reference[]
  > & {
    powers?: readonly Reference[];
  };
  overview: { headline: string; intro: string; win: string };
  tactics: readonly (readonly string[])[];
  growth: readonly (readonly string[])[];
  builds: readonly Build[];
  acquisition: string;
  acquisitionTitle?: string;
  powers?: readonly PowerPick[];
  tooltipPowers?: readonly Pick<PowerPick, "id" | "name" | "effect">[];
  powersNote?: string;
};
export type Sky = ReturnType<typeof constellation>;
