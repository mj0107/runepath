export type RelicRarity = "Epic" | "Rare" | "Common";
export type RelicSort = "popular" | "name";

export type RelicBuildSummary = {
  title: string;
  condition: string;
  slots: readonly string[];
  choice?: { pick: number; repeatable?: boolean };
  count: number;
};

type RelicChampion = {
  id: string;
  slug: string;
  name: string;
  region: string;
  focus: number;
};

export type RelicChampionUsage = {
  champion: RelicChampion;
  builds: RelicBuildSummary[];
};

export type RelicEntry = {
  id: string;
  name: string;
  effect: string;
  rarity: RelicRarity;
  champions: RelicChampionUsage[];
};

export const rarityOrder: readonly RelicRarity[] = ["Epic", "Rare", "Common"];

export const rarityLabels: Record<RelicRarity, string> = {
  Epic: "서사급",
  Rare: "희귀급",
  Common: "일반급",
};

export const rarityTextColors: Record<RelicRarity, string> = {
  Epic: "text-fuchsia-300",
  Rare: "text-sky-300",
  Common: "text-emerald-300",
};

function isRelicRarity(value: string): value is RelicRarity {
  return value === "Epic" || value === "Rare" || value === "Common";
}

export function parseRelicParams(
  params: Pick<URLSearchParams, "get">,
  validIds: ReadonlySet<string>,
) {
  const rawRarity = params.get("rarity") ?? "";
  const rarity: RelicRarity | "" = isRelicRarity(rawRarity) ? rawRarity : "";
  const query = params.get("q") ?? "";
  const sort: RelicSort = params.get("sort") === "name" ? "name" : "popular";
  const rawRelic = params.get("relic") ?? "";
  const relic = validIds.has(rawRelic) ? rawRelic : "";
  return { query, rarity, sort, relic };
}

export function buildRelicUrl(
  {
    query,
    rarity,
    sort,
    relic,
  }: {
    query: string;
    rarity: RelicRarity | "";
    sort: RelicSort;
    relic: string;
  },
  currentSearch = "",
) {
  const params = new URLSearchParams(currentSearch);
  if (rarity) {
    params.set("rarity", rarity);
  } else {
    params.delete("rarity");
  }
  const trimmed = query.trim();
  if (trimmed) {
    params.set("q", trimmed);
  } else {
    params.delete("q");
  }
  if (sort === "name") {
    params.set("sort", "name");
  } else {
    params.delete("sort");
  }
  if (relic) {
    params.set("relic", relic);
  } else {
    params.delete("relic");
  }
  const qs = params.toString();
  return qs ? `/relics?${qs}` : "/relics";
}

const normalize = (value: string) => value.replace(/[\s:：]/g, "").toLowerCase();

export function filterAndSortRelics(
  items: readonly RelicEntry[],
  query: string,
  rarity: RelicRarity | "",
  sort: RelicSort,
) {
  const term = normalize(query);
  const filtered = items.filter((item) => {
    if (rarity && item.rarity !== rarity) return false;
    if (!term) return true;
    return (
      normalize(item.name).includes(term) ||
      normalize(item.effect).includes(term)
    );
  });
  return [...filtered].sort((a, b) => {
    if (sort === "popular") {
      const diff = b.champions.length - a.champions.length;
      if (diff !== 0) return diff;
    }
    return a.name.localeCompare(b.name, "ko");
  });
}
