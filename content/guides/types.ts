import type { SourceId } from "@/content/sources";
import type { relics } from "@/content/glossary/relics";
import type { starPowers } from "./stars";

type RelicId = keyof typeof relics;
export type Build = {
  id: string;
  title: string;
  condition: string;
  tip: string;
  slots: readonly [RelicId, RelicId, RelicId];
  sources: readonly SourceId[];
};
export type Profile = {
  slug: string;
  name: string;
  title: string;
  region: string;
  style: string;
  difficulty: 1 | 2 | 3 | 4;
  crop: string;
  viewport: readonly [number, number, number, number];
  preview: readonly { id: string; alt: string }[];
  cardNote?: string;
  cards: Record<string, { id: string; description: string }>;
  aliases?: Record<string, string>;
};
export type Guide = {
  revision: { version: string; patch: string; reviewedAt: string };
  references: Record<
    "overview" | "growth" | "acquisition",
    readonly SourceId[]
  >;
  overview: { headline: string; intro: string; win: string };
  tactics: readonly (readonly string[])[];
  growth: readonly (readonly string[])[];
  builds: readonly Build[];
  acquisition: string;
  acquisitionTitle?: string;
};
export type Sky = {
  powers: ReturnType<typeof starPowers>;
  positions: number[][];
  bonus: readonly (readonly string[])[];
};
