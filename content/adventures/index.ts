import {
  CURRENCY_FILTERS,
  CURRENCY_PRIORITY,
  REGION_CODE_BY_KO,
  REGION_LABELS,
  REWARD_META,
  itemCertaintyForCurrency,
  makeRewardItem,
  type Certainty,
  type CurrencyFilterId,
  type CurrencyFilterMeta,
  type RegionCode,
  type RewardItem,
  type RewardKind,
  type RewardMeta,
  type RewardStep,
} from "./rewards";
import {
  MAP_REGIONS,
  WORLD_ADVENTURES,
  type AdventureBoss,
  type AdventureCampaign,
  type ClearCondition,
  type MapRegion,
  type MapRegionId,
  type RequiredChampion,
  type WorldAdventure,
} from "./world-adventures";
import { localPath } from "@/app/ui";

export {
  CURRENCY_FILTERS,
  CURRENCY_PRIORITY,
  MAP_REGIONS,
  REGION_CODE_BY_KO,
  REGION_LABELS,
  REWARD_META,
  WORLD_ADVENTURES,
  itemCertaintyForCurrency,
  makeRewardItem,
  type AdventureBoss,
  type AdventureCampaign,
  type Certainty,
  type ClearCondition,
  type CurrencyFilterId,
  type CurrencyFilterMeta,
  type MapRegion,
  type MapRegionId,
  type RegionCode,
  type RequiredChampion,
  type RewardItem,
  type RewardKind,
  type RewardMeta,
  type RewardStep,
  type WorldAdventure,
};

export interface AdventureFilterState {
  campaign: "all" | "world" | "nightmare" | "champion";
  currency: CurrencyFilterId | "";
  rewardRegion: RegionCode | "";
  champion: string;
  unclaimedOnly: boolean;
}

export const defaultAdventureFilter: AdventureFilterState = {
  campaign: "all",
  currency: "",
  rewardRegion: "",
  champion: "",
  unclaimedOnly: false,
};

export interface FilteredAdventure {
  adventure: WorldAdventure;
  matchedSteps: readonly RewardStep[];
  unclaimedMatchedSteps: readonly RewardStep[];
  totalSteps: number;
  claimedSteps: number;
  remainingSteps: number;
  isComplete: boolean;
  hasGuaranteedMatch: boolean;
  hasRandomMatch: boolean;
}

export interface RegionRewardIcon {
  id: CurrencyFilterId;
  icon: string;
  ko: string;
  en: string;
}

export interface RegionSummary {
  regionId: MapRegionId;
  adventureCount: number;
  remainingSteps: number;
  isComplete: boolean;
  hasZoe: boolean;
  rewardIcons: readonly RegionRewardIcon[];
}

export function rewardClaimKey(adventureId: string, stepId: string): string {
  return `${adventureId}:${stepId}`;
}

export function isStepClaimed(
  adventureId: string,
  stepId: string,
  claimedSet: ReadonlySet<string>,
): boolean {
  return claimedSet.has(rewardClaimKey(adventureId, stepId));
}

export function itemMatchesFilter(
  item: RewardItem,
  filter: Pick<AdventureFilterState, "currency" | "rewardRegion" | "champion">,
): boolean {
  if (filter.champion) {
    if (item.kind !== "championFragment" || item.championSlug !== filter.champion) {
      return false;
    }
  }
  if (filter.currency) {
    const currencies = REWARD_META[item.kind].currencies;
    if (!currencies.includes(filter.currency)) return false;
  }
  if (filter.rewardRegion) {
    // 지역 미지정 무작위 용기는 지역 필터 활성 시 제외한다.
    if (item.region !== filter.rewardRegion) return false;
  }
  return true;
}

export function stepMatchesFilter(
  step: RewardStep,
  filter: Pick<AdventureFilterState, "currency" | "rewardRegion" | "champion">,
): boolean {
  if (!filter.currency && !filter.rewardRegion && !filter.champion) return true;
  // currency, rewardRegion, champion이 함께 지정되면 같은 아이템이 모두 만족해야 한다.
  return step.items.some((item) => itemMatchesFilter(item, filter));
}

export function filterAdventures(
  adventures: readonly WorldAdventure[],
  filter: AdventureFilterState,
  claimedSet: ReadonlySet<string>,
): FilteredAdventure[] {
  const hasItemFilter = Boolean(
    filter.currency || filter.rewardRegion || filter.champion,
  );
  const results: FilteredAdventure[] = [];

  for (const adventure of adventures) {
    if (filter.campaign !== "all" && adventure.campaign !== filter.campaign) {
      continue;
    }

    let totalSteps = 0;
    let claimedSteps = 0;
    const matchedSteps: RewardStep[] = [];
    const unclaimedMatchedSteps: RewardStep[] = [];
    let hasGuaranteedMatch = false;
    let hasRandomMatch = false;

    for (const step of adventure.rewards) {
      const matched = stepMatchesFilter(step, filter);
      if (matched) matchedSteps.push(step);

      // 반복 보상은 완료 총계와 미획득 수에서 제외한다.
      if (!step.repeatable) {
        totalSteps += 1;
        const claimed = isStepClaimed(adventure.id, step.id, claimedSet);
        if (claimed) claimedSteps += 1;
        if (matched && !claimed) unclaimedMatchedSteps.push(step);
      }

      if (!matched) continue;
      for (const item of step.items) {
        if (!itemMatchesFilter(item, filter)) continue;
        const certainty = itemCertaintyForCurrency(item, filter.currency);
        if (certainty === "guaranteed") {
          hasGuaranteedMatch = true;
        } else {
          hasRandomMatch = true;
        }
      }
    }

    if (hasItemFilter && matchedSteps.length === 0) continue;

    const remainingSteps = totalSteps - claimedSteps;
    if (filter.unclaimedOnly && unclaimedMatchedSteps.length === 0) {
      continue;
    }

    results.push({
      adventure,
      matchedSteps,
      unclaimedMatchedSteps,
      totalSteps,
      claimedSteps,
      remainingSteps,
      isComplete: !adventure.variableSlots && totalSteps > 0 && remainingSteps === 0,
      hasGuaranteedMatch,
      hasRandomMatch,
    });
  }

  return results;
}

const CURRENCY_META_BY_ID: Readonly<Record<CurrencyFilterId, CurrencyFilterMeta>> =
  Object.fromEntries(CURRENCY_FILTERS.map((c) => [c.id, c])) as Record<
    CurrencyFilterId,
    CurrencyFilterMeta
  >;

export function summarizeRegion(
  regionId: MapRegionId,
  filteredResults: readonly FilteredAdventure[],
  filter: Pick<AdventureFilterState, "currency" | "rewardRegion" | "champion"> = {
    currency: "",
    rewardRegion: "",
    champion: "",
  },
): RegionSummary {
  const regionEntries = filteredResults.filter(
    (entry) => entry.adventure.mapRegion === regionId,
  );
  const currencies = new Set<CurrencyFilterId>();
  let remainingSteps = 0;
  let hasZoe = false;

  for (const entry of regionEntries) {
    if (entry.adventure.guideSlug === "zoe") hasZoe = true;

    for (const step of entry.unclaimedMatchedSteps) {
      remainingSteps += 1;
      for (const item of step.items) {
        if (!itemMatchesFilter(item, filter)) continue;
        if (filter.currency) {
          currencies.add(filter.currency);
        } else {
          for (const c of REWARD_META[item.kind].currencies) {
            currencies.add(c);
          }
        }
      }
    }
  }

  const rewardIcons: RegionRewardIcon[] = [...currencies]
    .sort((a, b) => CURRENCY_PRIORITY[a] - CURRENCY_PRIORITY[b])
    .slice(0, 3)
    .map((id) => {
      const meta = CURRENCY_META_BY_ID[id];
      return { id: meta.id, icon: meta.icon, ko: meta.ko, en: meta.en };
    });

  const isComplete =
    regionEntries.length > 0 &&
    regionEntries.every((entry) => entry.isComplete);

  return {
    regionId,
    adventureCount: regionEntries.length,
    remainingSteps,
    isComplete,
    hasZoe,
    rewardIcons,
  };
}

export interface CampaignProgressSummary {
  campaign: AdventureCampaign;
  adventureCount: number;
  claimedSteps: number;
  fixedAdventureCount: number;
  fixedTotalSteps: number;
  fixedClaimedSteps: number;
  variableClaimedSteps: number;
  hasVariableSlots: boolean;
}

export function summarizeCampaignProgress(
  adventures: readonly WorldAdventure[],
  campaign: AdventureCampaign,
  claimedSet: ReadonlySet<string>,
): CampaignProgressSummary {
  let adventureCount = 0;
  let claimedSteps = 0;
  let fixedAdventureCount = 0;
  let fixedTotalSteps = 0;
  let fixedClaimedSteps = 0;
  let variableClaimedSteps = 0;
  let hasVariableSlots = false;

  for (const adventure of adventures) {
    if (adventure.campaign !== campaign) continue;
    adventureCount += 1;
    const isVariable = Boolean(adventure.variableSlots);
    if (isVariable) {
      hasVariableSlots = true;
    } else {
      fixedAdventureCount += 1;
    }

    for (const step of adventure.rewards) {
      // 반복 보상은 진행도 집계에서 제외한다.
      if (step.repeatable) continue;
      const claimed = isStepClaimed(adventure.id, step.id, claimedSet);
      if (!isVariable) fixedTotalSteps += 1;
      if (claimed) {
        claimedSteps += 1;
        if (isVariable) variableClaimedSteps += 1;
        else fixedClaimedSteps += 1;
      }
    }
  }

  return {
    campaign,
    adventureCount,
    claimedSteps,
    fixedAdventureCount,
    fixedTotalSteps,
    fixedClaimedSteps,
    variableClaimedSteps,
    hasVariableSlots,
  };
}

export type ConstellationCurrencyKey =
  | "championFragments"
  | "fragments"
  | "starCrystals"
  | "novaCrystals"
  | "gemstones";

const EMPTY_CLAIMED: ReadonlySet<string> = new Set();

export function getChampionFragmentName(
  championSlug: string,
): { ko: string; en: string } | null {
  for (const adventure of WORLD_ADVENTURES) {
    for (const step of adventure.rewards) {
      for (const item of step.items) {
        if (
          item.kind === "championFragment" &&
          item.championSlug === championSlug &&
          item.championName
        ) {
          return item.championName;
        }
      }
    }
  }
  return null;
}

function getDedicatedFragmentHref(
  championSlug: string,
  en: boolean,
): string | null {
  const matches = filterAdventures(
    WORLD_ADVENTURES,
    { ...defaultAdventureFilter, champion: championSlug },
    EMPTY_CLAIMED,
  );
  if (matches.length === 0) return null;
  const regionHash = matches[0].adventure.mapRegion.toLowerCase();
  const params = new URLSearchParams({
    currency: "fragments",
    champion: championSlug,
  });
  return `${localPath(`/adventures?${params.toString()}`, en)}#${regionHash}`;
}

export function getChampionCampaignHref(
  championSlug: string,
  en: boolean,
): string | null {
  const adv = WORLD_ADVENTURES.find(
    (entry) =>
      entry.campaign === "champion" &&
      entry.requiredChampion?.slug === championSlug,
  );
  if (!adv) return null;
  const params = new URLSearchParams({
    campaign: "champion",
    adventure: adv.id,
  });
  return `${localPath(`/adventures?${params.toString()}`, en)}#${adv.mapRegion.toLowerCase()}`;
}

export function getConstellationCurrencyHref(
  key: ConstellationCurrencyKey,
  region: string,
  championSlug: string,
  en: boolean,
): string | null {
  if (key === "championFragments") {
    return getDedicatedFragmentHref(championSlug, en);
  }

  if (key === "fragments") {
    return (
      getDedicatedFragmentHref(championSlug, en) ??
      localPath("/adventures?currency=fragments", en)
    );
  }

  const currencyMap: Record<
    "starCrystals" | "novaCrystals" | "gemstones",
    CurrencyFilterId
  > = {
    starCrystals: "starCrystal",
    novaCrystals: "novaCrystal",
    gemstones: "gemstone",
  };
  const currency = currencyMap[key];
  const regionCode = region as RegionCode;
  const matches = filterAdventures(
    WORLD_ADVENTURES,
    { ...defaultAdventureFilter, currency, rewardRegion: regionCode },
    EMPTY_CLAIMED,
  );
  if (matches.length === 0) return null;
  const params = new URLSearchParams({ currency, rewardRegion: regionCode });
  return localPath(`/adventures?${params.toString()}`, en);
}
