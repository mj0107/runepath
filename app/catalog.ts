import type {
  SharedBonus,
  SharedBonusEffect,
} from "@/content/guides/shared-bonuses";
import champions from "./champions.json";
import regions from "./regions.json";

export const currentPatch = "7.12";
export const roster = champions;
export type Champion = (typeof champions)[number];
export type CatalogChampion = Champion & {
  slug?: string;
  bonuses?: readonly SharedBonus[];
  alternateName?: string;
  difficulty: 1 | 2 | 3 | 4;
  style: string;
};

export type CatalogSort = "name" | "new" | "easy" | "hard";

export const bonusLabels = {
  all: ["공용 보너스 전체", "All shared bonuses"],
  reroll: ["다시 받기", "Rerolls"],
  xp: ["경험치", "XP"],
  gold: ["시작 골드", "Starting Gold"],
  health: ["넥서스 체력", "Nexus Health"],
  regen: ["재생", "Regen"],
  revive: ["부활", "Revive"],
  vision: ["시야 / 예지력", "Vision"],
  epicItem: ["서사급 아이템 확률", "Epic item chance"],
  epicPower: ["서사급 능력 확률", "Epic power chance"],
  gift: ["저편에서 온 선물", "Gifts From Beyond"],
  global: ["모든 챔피언 대상", "Applies to all champions"],
} satisfies Record<SharedBonusEffect | "all" | "global", [string, string]>;

export type BonusFilter = keyof typeof bonusLabels;

export type CatalogFilters = {
  bonus: BonusFilter | "";
  query: string;
  region: string;
  sort: CatalogSort;
};

export const defaultCatalogFilters: CatalogFilters = {
  bonus: "",
  query: "",
  region: "",
  sort: "name",
};

export const regionIcons: Record<string, string> = regions;

export const championThumbnail = (id: string, width: 240 | 384 | 400 | 640) =>
  `/lor/champions/${width}/${id}.webp`;
export const regionLogo = (icon: string) => `/lor/regions/${icon}.webp`;

const CHOSEONG = [
  "ㄱ",
  "ㄲ",
  "ㄴ",
  "ㄷ",
  "ㄸ",
  "ㄹ",
  "ㅁ",
  "ㅂ",
  "ㅃ",
  "ㅅ",
  "ㅆ",
  "ㅇ",
  "ㅈ",
  "ㅉ",
  "ㅊ",
  "ㅋ",
  "ㅌ",
  "ㅍ",
  "ㅎ",
] as const;

const normalize = (value: string) =>
  value.replace(/[\s:：\-_·]/g, "").toLowerCase();

const isChoseong = (value: string) => /^[ㄱ-ㅎ]+$/.test(value);

export function extractChoseong(text: string): string {
  let out = "";
  for (const ch of text) {
    const code = ch.charCodeAt(0);
    if (code >= 0xac00 && code <= 0xd7a3) {
      out += CHOSEONG[Math.floor((code - 0xac00) / 588)];
    } else if (/^[ㄱ-ㅎ]$/.test(ch)) {
      out += ch;
    }
  }
  return out;
}

const championAliases: Record<string, readonly string[]> = {
  "aurelion-sol": ["아솔", "아우솔", "asol"],
  "miss-fortune": ["미포", "mf"],
  "twisted-fate": ["트페", "tf"],
  "master-yi": ["마이", "마스터이", "myi"],
  "tahm-kench": ["탐켄", "켄치", "tk"],
  "elder-dragon": ["장로드래곤", "장로", "엘더"],
  "the-poro-king": ["포로왕", "포킹", "포로킹"],
  "lux-illuminated": ["빛럭스", "광명럭스", "새럭스", "뉴럭스"],
  "nunu-willump": ["누누", "윌럼프"],
  "lee-sin": ["리신"],
  fiddlesticks: ["피들"],
  heimerdinger: ["하이머", "딩거", "하딩"],
  mordekaiser: ["모데"],
  leblanc: ["르블"],
  caitlyn: ["케틀"],
  tryndamere: ["트린"],
  volibear: ["볼베"],
  vladimir: ["블라디"],
  lissandra: ["리산"],
  kindred: ["킨드"],
  evelynn: ["이블"],
  morgana: ["모르"],
  "spirit-blossom-ahri": ["영꽃아리", "영혼아리", "sbahri"],
  "spirit-blossom-evelynn": ["영꽃이블린", "영꽃이블", "sbevelynn"],
  "spirit-blossom-kindred": ["영꽃킨드레드", "영꽃킨드", "sbkindred"],
  "spirit-blossom-master-yi": ["영꽃마스터이", "영꽃마이", "sbmasteryi"],
  "spirit-blossom-teemo": ["영꽃티모", "sbteemo"],
  "spirit-blossom-yasuo": ["영꽃야스오", "sbyasuo"],
};

export function matchesChampionQuery(
  champion: Pick<CatalogChampion, "name" | "slug" | "alternateName">,
  rawQuery: string,
): boolean {
  const term = normalize(rawQuery);
  if (!term) return true;

  const normName = normalize(champion.name);
  if (normName.includes(term)) return true;
  if (
    champion.alternateName &&
    normalize(champion.alternateName).includes(term)
  ) {
    return true;
  }

  const choseongOnly = isChoseong(term);
  if (choseongOnly && extractChoseong(normName).includes(term)) {
    return true;
  }

  const slug = champion.slug ?? "";
  if (slug) {
    const normSlug = normalize(slug);
    if (normSlug.includes(term)) return true;
    const slugInitials = slug
      .split("-")
      .map((part) => part[0] ?? "")
      .join("")
      .toLowerCase();
    if (slugInitials.includes(term)) return true;

    const aliases = championAliases[slug];
    if (aliases) {
      for (const alias of aliases) {
        const normAlias = normalize(alias);
        if (normAlias.includes(term)) return true;
        if (choseongOnly && extractChoseong(normAlias).includes(term)) {
          return true;
        }
      }
    }
  }

  return false;
}

function comparePatch(a?: string, b?: string): number {
  if (a === b) return 0;
  if (!a) return -1;
  if (!b) return 1;
  const ap = a.split(".").map(Number);
  const bp = b.split(".").map(Number);
  const len = Math.max(ap.length, bp.length);
  for (let i = 0; i < len; i++) {
    const diff = (ap[i] ?? 0) - (bp[i] ?? 0);
    if (diff !== 0) return diff;
  }
  return 0;
}

export function matchingBonuses(
  champion: CatalogChampion,
  { bonus, region }: Pick<CatalogFilters, "bonus" | "region">,
) {
  if (!bonus) return [];
  return (champion.bonuses ?? []).filter(
    ({ regions, effect }) =>
      (bonus === "all" ||
        (bonus === "global" ? !regions.length : effect === bonus)) &&
      (!region || !regions.length || regions.includes(region)),
  );
}

export function filterChampions(
  items: readonly CatalogChampion[],
  filters: CatalogFilters,
) {
  const icon = filters.region ? regionIcons[filters.region] : undefined;
  const filtered = items.filter(
    (c) =>
      matchesChampionQuery(c, filters.query) &&
      (filters.bonus
        ? matchingBonuses(c, filters).length > 0
        : !filters.region ||
          (icon ? c.icons.includes(icon) : c.region === filters.region)),
  );

  return [...filtered].sort((a, b) => {
    if (filters.sort === "new") {
      const diff = comparePatch(b.releasePatch, a.releasePatch);
      if (diff !== 0) return diff;
    } else if (filters.sort === "easy") {
      const diff = a.difficulty - b.difficulty;
      if (diff !== 0) return diff;
    } else if (filters.sort === "hard") {
      const diff = b.difficulty - a.difficulty;
      if (diff !== 0) return diff;
    }
    return a.name.localeCompare(b.name, "ko");
  });
}

function isCatalogSort(value: string): value is CatalogSort {
  return (
    value === "name" || value === "new" || value === "easy" || value === "hard"
  );
}

export function parseCatalogParams(
  params: Pick<URLSearchParams, "get">,
): CatalogFilters {
  const rawRegion = params.get("region") ?? "";
  const region = Object.hasOwn(regionIcons, rawRegion) ? rawRegion : "";
  const query = params.get("q") ?? "";
  const rawSort = params.get("sort") ?? "";
  const sort: CatalogSort = isCatalogSort(rawSort) ? rawSort : "name";
  const rawBonus = params.get("bonus") ?? "";
  const bonus = Object.hasOwn(bonusLabels, rawBonus)
    ? (rawBonus as BonusFilter)
    : "";
  return { query, region, sort, bonus };
}

export function buildCatalogUrl(filters: CatalogFilters, currentSearch = "") {
  const params = new URLSearchParams(currentSearch);
  if (filters.region && Object.hasOwn(regionIcons, filters.region)) {
    params.set("region", filters.region);
  } else {
    params.delete("region");
  }
  const trimmed = filters.query.trim();
  if (trimmed) {
    params.set("q", trimmed);
  } else {
    params.delete("q");
  }
  if (filters.sort !== "name") {
    params.set("sort", filters.sort);
  } else {
    params.delete("sort");
  }
  if (filters.bonus) params.set("bonus", filters.bonus);
  else params.delete("bonus");
  params.delete("budget");
  params.delete("stars");
  params.delete("difficulty");
  const qs = params.toString();
  return qs ? `/?${qs}` : "/";
}

export function guideUrl(champion: Champion) {
  return champion.post
    ? `https://gall.dcinside.com/mgallery/board/view/?id=legendsofruneterra&no=${champion.post}`
    : `https://wiki.leagueoflegends.com/en-us/LoR:${champion.wiki}/PoC`;
}
