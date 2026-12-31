import regionsJson from "@/app/regions.json";
import { resourceIcons as icons } from "@/app/resource-icons";

export type Certainty = "guaranteed" | "random";

export type RegionCode =
  | "Demacia"
  | "Noxus"
  | "Ionia"
  | "Freljord"
  | "PiltoverZaun"
  | "Bilgewater"
  | "ShadowIsles"
  | "Targon"
  | "Shurima"
  | "BandleCity"
  | "Runeterra"
  | "SpiritBlossom";

export type CurrencyFilterId =
  | "starCrystal"
  | "novaShard"
  | "novaCrystal"
  | "gemstone"
  | "fragments"
  | "relic"
  | "glory"
  | "stardust";

export type RewardKind =
  | "bronzeVault"
  | "silverVault"
  | "goldVault"
  | "platinumVault"
  | "diamondVault"
  | "bronzeReliquary"
  | "silverReliquary"
  | "goldReliquary"
  | "silverStarVessel"
  | "goldStarVessel"
  | "minorGemstoneVessel"
  | "majorGemstoneVessel"
  | "novaCrystalVessel"
  | "wildFragment"
  | "championFragment"
  | "starCrystal"
  | "novaShard"
  | "novaCrystal"
  | "gemstone"
  | "stardust"
  | "glory"
  | "relic"
  | "title";

export interface RewardMeta {
  icon: string | null;
  ko: string;
  en: string;
  koTip: string;
  enTip: string;
  currencies: readonly CurrencyFilterId[];
  currencyGrants: Partial<Record<CurrencyFilterId, Certainty>>;
  certainty: Certainty;
}

export interface RewardItem {
  kind: RewardKind;
  amount: number;
  region?: RegionCode;
  championSlug?: string;
  championName?: { ko: string; en: string };
  customIcon?: string;
  customLabel?: { ko: string; en: string };
  koTip?: string;
  enTip?: string;
  certainty: Certainty;
}

export interface RewardStep {
  id: string;
  items: readonly RewardItem[];
  legendPoints?: number;
  repeatable?: boolean;
}

export interface CurrencyFilterMeta {
  id: CurrencyFilterId;
  icon: string;
  ko: string;
  en: string;
  /** 낮을수록 희귀도/우선순위가 높다. */
  priority: number;
}

export const REGION_LABELS: Record<RegionCode, { ko: string; en: string }> = {
  Demacia: { ko: "데마시아", en: "Demacia" },
  Noxus: { ko: "녹서스", en: "Noxus" },
  Ionia: { ko: "아이오니아", en: "Ionia" },
  Freljord: { ko: "프렐요드", en: "Freljord" },
  PiltoverZaun: { ko: "필트오버 & 자운", en: "Piltover & Zaun" },
  Bilgewater: { ko: "빌지워터", en: "Bilgewater" },
  ShadowIsles: { ko: "그림자 군도", en: "Shadow Isles" },
  Targon: { ko: "타곤", en: "Targon" },
  Shurima: { ko: "슈리마", en: "Shurima" },
  BandleCity: { ko: "밴들 시티", en: "Bandle City" },
  Runeterra: { ko: "룬테라", en: "Runeterra" },
  SpiritBlossom: { ko: "영혼의 꽃", en: "Spirit Blossom" },
};

// app/regions.json(한국어 -> 영문 코드)을 단일 소스로 역매핑한다.
export const REGION_CODE_BY_KO: Readonly<Record<string, RegionCode>> =
  Object.fromEntries(
    Object.entries(regionsJson).map(([ko, code]) => [ko, code as RegionCode]),
  );

// 우선순위: novaCrystal > novaShard > starCrystal > gemstone > relic > fragments > glory > stardust
export const CURRENCY_FILTERS: readonly CurrencyFilterMeta[] = [
  {
    id: "novaCrystal",
    icon: icons.constellation.Nova_Crystal,
    ko: "노바 수정",
    en: "Nova Crystal",
    priority: 1,
  },
  {
    id: "novaShard",
    icon: icons.constellation.Nova_Shard,
    ko: "노바 파편",
    en: "Nova Shards",
    priority: 2,
  },
  {
    id: "starCrystal",
    icon: icons.constellation.Star_Crystal,
    ko: "별 수정",
    en: "Star Crystal",
    priority: 3,
  },
  {
    id: "gemstone",
    icon: icons.constellation.Gemstone,
    ko: "보석",
    en: "Gemstone",
    priority: 4,
  },
  {
    id: "relic",
    icon: icons.reliquaries.Gold_Reliquary,
    ko: "유물",
    en: "Relic",
    priority: 5,
  },
  {
    id: "fragments",
    icon: icons.fragments.Wild_Fragment,
    ko: "파편",
    en: "Fragments",
    priority: 6,
  },
  {
    id: "glory",
    icon: icons.shop.Glory,
    ko: "영광",
    en: "Glory",
    priority: 7,
  },
  {
    id: "stardust",
    icon: icons.shop.Stardust,
    ko: "별가루",
    en: "Stardust",
    priority: 8,
  },
];

export const CURRENCY_PRIORITY: Readonly<Record<CurrencyFilterId, number>> = {
  novaCrystal: 1,
  novaShard: 2,
  starCrystal: 3,
  gemstone: 4,
  relic: 5,
  fragments: 6,
  glory: 7,
  stardust: 8,
};

// 용기 내용물/드롭률 기준: LoR Wiki Template:PoCStarVesselsTable,
// Template:PoCGemstoneVesselsTable, Template:PoCVaultsTable, Template:PoCReliquariesTable
export const REWARD_META: Record<RewardKind, RewardMeta> = {
  bronzeVault: {
    icon: icons.vaults.Bronze_Vault,
    ko: "브론즈 금고",
    en: "Bronze Vault",
    koTip: "무작위 챔피언 파편 5개(95%) 또는 10개(5%)를 얻습니다.",
    enTip: "Grants 5 (95%) or 10 (5%) random Champion Fragments.",
    currencies: ["fragments"],
    currencyGrants: { fragments: "random" },
    certainty: "random",
  },
  silverVault: {
    icon: icons.vaults.Silver_Vault,
    ko: "실버 금고",
    en: "Silver Vault",
    koTip: "무작위 챔피언 파편 10개(90%) 또는 15개(10%)를 얻습니다.",
    enTip: "Grants 10 (90%) or 15 (10%) random Champion Fragments.",
    currencies: ["fragments"],
    currencyGrants: { fragments: "random" },
    certainty: "random",
  },
  goldVault: {
    icon: icons.vaults.Gold_Vault,
    ko: "골드 금고",
    en: "Gold Vault",
    koTip:
      "중복 보호가 적용된 챔피언 파편 20~30개와 확률(30%)로 일반 유물을 얻습니다.",
    enTip:
      "Grants 20 to 30 Champion Fragments (duplicate protected) and a 30% chance at a Common Relic.",
    currencies: ["fragments", "relic"],
    currencyGrants: { fragments: "random", relic: "random" },
    certainty: "random",
  },
  platinumVault: {
    icon: icons.vaults.Platinum_Vault,
    ko: "플래티넘 금고",
    en: "Platinum Vault",
    koTip:
      "중복 보호가 적용된 챔피언 파편 40~50개와 확률(30%)로 희귀 유물을 얻습니다.",
    enTip:
      "Grants 40 to 50 Champion Fragments (duplicate protected) and a 30% chance at a Rare Relic.",
    currencies: ["fragments", "relic"],
    currencyGrants: { fragments: "random", relic: "random" },
    certainty: "random",
  },
  diamondVault: {
    icon: icons.vaults.Diamond_Vault,
    ko: "다이아몬드 금고",
    en: "Diamond Vault",
    koTip:
      "중복 보호가 적용된 챔피언 파편 80~240개, 만능 파편 20~100개, 상급 우주의 축복(65%) 또는 희귀 유물(35%)을 얻습니다. 추가 확률로 별 수정 10개(20%) 또는 보석 150개(5%)가 나옵니다.",
    enTip:
      "Grants 80 to 240 Champion Fragments (duplicate protected), 20 to 100 Wild Fragments, and a Greater Cosmic Blessing (65%) or Rare Relic (35%), with bonus chances for 10 Star Crystals (20%) or 150 Gemstones (5%).",
    currencies: ["fragments", "relic", "starCrystal", "gemstone"],
    currencyGrants: {
      fragments: "random",
      relic: "random",
      starCrystal: "random",
      gemstone: "random",
    },
    certainty: "random",
  },
  bronzeReliquary: {
    icon: icons.reliquaries.Bronze_Reliquary,
    ko: "브론즈 유물함",
    en: "Bronze Reliquary",
    koTip: "일반 유물(90%) 또는 희귀 유물(10%)을 얻습니다.",
    enTip: "Grants a Common Relic (90%) or a Rare Relic (10%).",
    currencies: ["relic"],
    currencyGrants: { relic: "random" },
    certainty: "random",
  },
  silverReliquary: {
    icon: icons.reliquaries.Silver_Reliquary,
    ko: "실버 유물함",
    en: "Silver Reliquary",
    koTip: "희귀 유물 1개를 얻습니다.",
    enTip: "Grants a random Rare Relic.",
    currencies: ["relic"],
    currencyGrants: { relic: "random" },
    certainty: "random",
  },
  goldReliquary: {
    icon: icons.reliquaries.Gold_Reliquary,
    ko: "골드 유물함",
    en: "Gold Reliquary",
    koTip: "중복 보호가 적용된 서사급 유물 1개(모두 보유 시 타곤 보석 50개)와 영혼의 대장간을 얻습니다.",
    enTip:
      "Grants a duplicate-protected Epic Relic (or 50 Targon Gemstones if all owned) plus a Spirit Forge.",
    currencies: ["relic"],
    currencyGrants: { relic: "random" },
    certainty: "random",
  },
  silverStarVessel: {
    icon: icons.vessels.Silver_Star_Vessel,
    ko: "실버 별 용기",
    en: "Silver Star Vessel",
    koTip:
      "별 수정 5~25개와 별가루 75~250개(5% 확률로 노바 파편 20개로 대체)를 얻습니다.",
    enTip:
      "Grants 5 to 25 Star Crystals and 75 to 250 Stardust (5% chance to replace Stardust with 20 Nova Shards).",
    currencies: ["starCrystal", "stardust", "novaShard"],
    currencyGrants: {
      starCrystal: "random",
      stardust: "random",
      novaShard: "random",
    },
    certainty: "random",
  },
  goldStarVessel: {
    icon: icons.vessels.Gold_Star_Vessel,
    ko: "골드 별 용기",
    en: "Gold Star Vessel",
    koTip:
      "별 수정 10~40개, 별가루 150~500개, 노바 파편 20~50개(1% 확률로 노바 수정 1개)를 얻습니다.",
    enTip:
      "Grants 10 to 40 Star Crystals, 150 to 500 Stardust, and 20 to 50 Nova Shards (1% chance for 1 Nova Crystal).",
    currencies: ["starCrystal", "stardust", "novaShard", "novaCrystal"],
    currencyGrants: {
      starCrystal: "random",
      stardust: "random",
      novaShard: "random",
      novaCrystal: "random",
    },
    certainty: "random",
  },
  minorGemstoneVessel: {
    icon: icons.vessels.Minor_Gemstone_Vessel,
    ko: "소형 보석 용기",
    en: "Minor Gemstone Vessel",
    koTip: "보석 20개(85%), 50개(14%), 또는 100개(1%)를 얻습니다.",
    enTip: "Grants 20 (85%), 50 (14%), or 100 (1%) Gemstones.",
    currencies: ["gemstone"],
    currencyGrants: { gemstone: "random" },
    certainty: "random",
  },
  majorGemstoneVessel: {
    icon: icons.vessels.Major_Gemstone_Vessel,
    ko: "대형 보석 용기",
    en: "Major Gemstone Vessel",
    koTip: "보석 200~800개를 얻습니다.",
    enTip: "Grants 200 (65%), 300 (24%), 400 (10%), or 800 (1%) Gemstones.",
    currencies: ["gemstone"],
    currencyGrants: { gemstone: "random" },
    certainty: "random",
  },
  novaCrystalVessel: {
    icon: icons.vessels.Nova_Crystal_Vessel,
    ko: "노바 수정 용기",
    en: "Nova Crystal Vessel",
    koTip:
      "노바 수정 1개와 별가루 500개를 확정으로 얻고, 별 수정 20~40개(수량 변동)와 확률로 보석을 추가 획득합니다. 지역이 지정된 경우 해당 지역 노바 수정이 확정됩니다.",
    enTip:
      "Always grants 1 Nova Crystal and 500 Stardust, plus 20 to 40 Star Crystals (variable amount) and a chance for Gemstones. Guaranteed for the shown region when specified.",
    currencies: ["novaCrystal", "starCrystal", "stardust", "gemstone"],
    currencyGrants: {
      novaCrystal: "random",
      starCrystal: "random",
      stardust: "guaranteed",
      gemstone: "random",
    },
    // 지역 미지정 용기는 무작위 지역이므로 기본값은 random. 지역 지정 인스턴스는 makeRewardItem에서 guaranteed로 오버라이드한다.
    certainty: "random",
  },
  wildFragment: {
    icon: icons.fragments.Wild_Fragment,
    ko: "만능 파편",
    en: "Wild Fragments",
    koTip: "챔피언 파편 대신 사용할 수 있습니다.",
    enTip: "Use these in place of Champion Fragments.",
    currencies: ["fragments"],
    currencyGrants: { fragments: "guaranteed" },
    certainty: "guaranteed",
  },
  championFragment: {
    icon: icons.fragments.Champion_Fragment,
    ko: "챔피언 파편",
    en: "Champion Fragments",
    koTip: "지정된 챔피언의 별자리와 성급 강화에 사용합니다.",
    enTip: "Upgrade the specified champion's stars and constellation.",
    currencies: ["fragments"],
    currencyGrants: { fragments: "guaranteed" },
    certainty: "guaranteed",
  },
  starCrystal: {
    icon: icons.constellation.Star_Crystal,
    ko: "별 수정",
    en: "Star Crystals",
    koTip: "해당 지역 챔피언의 별자리 능력을 잠금 해제할 때 씁니다.",
    enTip: "Unlock constellation powers for champions from this region.",
    currencies: ["starCrystal"],
    currencyGrants: { starCrystal: "guaranteed" },
    certainty: "guaranteed",
  },
  novaShard: {
    icon: icons.constellation.Nova_Shard,
    ko: "노바 파편",
    en: "Nova Shards",
    koTip: "같은 지역의 파편 100개로 노바 수정 1개를 만듭니다.",
    enTip: "Combine 100 shards from the same region into a Nova Crystal.",
    currencies: ["novaShard"],
    currencyGrants: { novaShard: "guaranteed" },
    certainty: "guaranteed",
  },
  novaCrystal: {
    icon: icons.constellation.Nova_Crystal,
    ko: "노바 수정",
    en: "Nova Crystal",
    koTip: "해당 지역 챔피언의 6성 능력을 잠금 해제할 때 씁니다.",
    enTip: "Unlock a 6-star power for a champion from this region.",
    currencies: ["novaCrystal"],
    currencyGrants: { novaCrystal: "guaranteed" },
    certainty: "guaranteed",
  },
  gemstone: {
    icon: icons.constellation.Gemstone,
    ko: "보석",
    en: "Gemstones",
    koTip: "해당 지역 챔피언의 별자리에서 보너스를 잠금 해제할 때 씁니다.",
    enTip: "Unlock constellation bonuses for champions from this region.",
    currencies: ["gemstone"],
    currencyGrants: { gemstone: "guaranteed" },
    certainty: "guaranteed",
  },
  stardust: {
    icon: icons.shop.Stardust,
    ko: "별가루",
    en: "Stardust",
    koTip: "별가루 상점에서 유물함과 용기 등으로 교환할 수 있습니다.",
    enTip: "Spend Stardust in the Emporium for reliquaries and vessels.",
    currencies: ["stardust"],
    currencyGrants: { stardust: "guaranteed" },
    certainty: "guaranteed",
  },
  glory: {
    icon: icons.shop.Glory,
    ko: "영광",
    en: "Glory",
    koTip: "영광 상점에서 보상과 교환하세요.",
    enTip: "Spend Glory in the Glory Store.",
    currencies: ["glory"],
    currencyGrants: { glory: "guaranteed" },
    certainty: "guaranteed",
  },
  relic: {
    icon: icons.reliquaries.Silver_Reliquary,
    ko: "희귀 유물",
    en: "Rare Relic",
    koTip: "지정된 유물을 확정으로 얻습니다.",
    enTip: "Grants the specified relic.",
    currencies: ["relic"],
    currencyGrants: { relic: "guaranteed" },
    certainty: "guaranteed",
  },
  title: {
    icon: null,
    ko: "칭호",
    en: "Title",
    koTip: "프로필에 장착할 수 있는 칭호입니다.",
    enTip: "Equip this title on your profile.",
    currencies: [],
    currencyGrants: {},
    certainty: "guaranteed",
  },
};

export function makeRewardItem(
  kind: RewardKind,
  amount: number,
  extra: Omit<RewardItem, "kind" | "amount" | "certainty"> = {},
): RewardItem {
  // 지역이 지정된 노바 수정 용기는 해당 지역의 노바 수정 1개가 확정 지급된다.
  const certainty: Certainty =
    kind === "novaCrystalVessel" && extra.region
      ? "guaranteed"
      : REWARD_META[kind].certainty;
  return { kind, amount, ...extra, certainty };
}

export function itemCertaintyForCurrency(
  item: RewardItem,
  currency: CurrencyFilterId | "",
): Certainty {
  if (!currency) return item.certainty;
  if (item.kind === "novaCrystalVessel" && item.region && currency === "novaCrystal") {
    return "guaranteed";
  }
  return REWARD_META[item.kind].currencyGrants[currency] ?? item.certainty;
}
