import {
  REGION_CODE_BY_KO,
  makeRewardItem,
  type RegionCode,
  type RewardItem,
  type RewardStep,
} from "./rewards";
import enRelics from "@/content/glossary/en/relics.json";
import { relics, relicThumbnail } from "@/content/glossary/relics";
import zoeMeta from "./zoe.json";
import { zoeRewards } from "./zoe-rewards";

export type AdventureCampaign = "world" | "nightmare" | "champion";

const koRelicMap = relics as Record<
  string,
  { name: string; effect: string; rarity: string }
>;
const enRelicMap = enRelics as Record<
  string,
  { name: string; effect: string; rarity: string }
>;

function makeCampaignRelic(
  id: string,
  fallback?: {
    ko: string;
    en: string;
    koTip: string;
    enTip: string;
  },
): RewardItem {
  const ko = koRelicMap[id];
  const en = enRelicMap[id];
  return makeRewardItem("relic", 1, {
    customIcon: relicThumbnail(id),
    customLabel: {
      ko: ko?.name ?? fallback?.ko ?? id,
      en: en?.name ?? fallback?.en ?? id,
    },
    koTip: ko?.effect ?? fallback?.koTip,
    enTip: en?.effect ?? fallback?.enTip,
  });
}

export interface RequiredChampion {
  slug: string;
  id: string;
  ko: string;
  en: string;
  stars: number;
}

export type MapRegionId =
  | "Freljord"
  | "Demacia"
  | "Noxus"
  | "PiltoverZaun"
  | "Ionia"
  | "Bilgewater"
  | "Shurima"
  | "Targon"
  | "ShadowIsles";

export interface MapRegion {
  id: MapRegionId;
  hash: string;
  ko: string;
  en: string;
  coords: { x: number; y: number };
  zoomScale: number;
}

export interface ClearCondition {
  region: RegionCode | "Any";
  count: number;
}

export interface AdventureBoss {
  id: string;
  ko: string;
  en: string;
  portrait: string;
}

export interface WorldAdventure {
  id: string;
  wikiId: string;
  campaign: AdventureCampaign;
  mapRegion: MapRegionId;
  regions: readonly RegionCode[];
  name: { ko: string; en: string };
  boss: AdventureBoss;
  stars: number;
  xp?: number;
  xpAlt?: number;
  specialRules?: readonly string[];
  requiredChampion?: RequiredChampion;
  clearConditions: readonly ClearCondition[];
  rewards: readonly RewardStep[];
  variableSlots?: boolean;
  guideSlug?: "zoe";
  sourceUrl: string;
}

// terrain_z1.jpg 실측 좌표 (타곤은 기존 world-map.tsx 캘리브레이션 기준 유지)
export const MAP_REGIONS: readonly MapRegion[] = [
  {
    id: "Freljord",
    hash: "freljord",
    ko: "프렐요드",
    en: "Freljord",
    coords: { x: 34, y: 34 },
    zoomScale: 2.7,
  },
  {
    id: "Demacia",
    hash: "demacia",
    ko: "데마시아",
    en: "Demacia",
    coords: { x: 33, y: 47 },
    zoomScale: 2.7,
  },
  {
    id: "Noxus",
    hash: "noxus",
    ko: "녹서스",
    en: "Noxus",
    coords: { x: 49, y: 44 },
    zoomScale: 2.7,
  },
  {
    id: "PiltoverZaun",
    hash: "piltoverzaun",
    ko: "필트오버 & 자운",
    en: "Piltover & Zaun",
    coords: { x: 61, y: 53 },
    zoomScale: 2.7,
  },
  {
    id: "Ionia",
    hash: "ionia",
    ko: "아이오니아",
    en: "Ionia",
    coords: { x: 75, y: 38 },
    zoomScale: 2.7,
  },
  {
    id: "Bilgewater",
    hash: "bilgewater",
    ko: "빌지워터",
    en: "Bilgewater",
    coords: { x: 75, y: 58 },
    zoomScale: 2.7,
  },
  {
    id: "Shurima",
    hash: "shurima",
    ko: "슈리마",
    en: "Shurima",
    coords: { x: 52, y: 66 },
    zoomScale: 2.7,
  },
  {
    id: "Targon",
    hash: "targon",
    ko: "타곤",
    en: "Targon",
    coords: { x: 40, y: 69 },
    zoomScale: 2.7,
  },
  {
    id: "ShadowIsles",
    hash: "shadowisles",
    ko: "그림자 군도",
    en: "Shadow Isles",
    coords: { x: 88, y: 69 },
    zoomScale: 2.7,
  },
];

// content/adventures/zoe-rewards.ts를 단일 소스로 변환한다.
// 총 62개 항목 중 s01..s61은 고유 보상이고 마지막 62번째 영광 50은 반복 보상(s62-repeat)이다.
// 3회에는 만능 파편 500과 친구(Friend) 칭호가 함께 포함되며, 61회는 초월체(Ascended) 칭호다.
const zoeRewardSteps: readonly RewardStep[] = zoeRewards.map((step, index) => {
  const isRepeat = index === zoeRewards.length - 1;
  const id = isRepeat
    ? `s${String(index + 1).padStart(2, "0")}-repeat`
    : `s${String(index + 1).padStart(2, "0")}`;
  return {
    id,
    items: step.items.map((entry) => {
      const region = entry.region ? REGION_CODE_BY_KO[entry.region] : undefined;
      return makeRewardItem(entry.kind, entry.amount, {
        ...(region ? { region } : {}),
        ...(entry.kind === "title"
          ? { customLabel: { ko: entry.ko, en: entry.en } }
          : {}),
        koTip: entry.koTip,
        enTip: entry.enTip,
      });
    }),
    legendPoints: 10000,
    ...(isRepeat ? { repeatable: true } : {}),
  };
});

// 출처: LoR Wiki (LoR:World_Adventures, LoR:Nightmare_Adventures 및 각 하위 페이지), Riot Data Dragon 7.12
export const WORLD_ADVENTURES: readonly WorldAdventure[] = [
  // LoL Data Dragon 16.24.1
  {
    id: "teemo-world",
    wikiId: "teemoWorld",
    campaign: "world",
    mapRegion: "PiltoverZaun",
    regions: ["PiltoverZaun"],
    name: { ko: "날쌘 정찰병", en: "The Swift Scout" },
    boss: {
      id: "01PZ008",
      ko: "티모",
      en: "Teemo",
      portrait: "/lor/champions/240/01PZ008.webp",
    },
    stars: 0,
    xp: 100,
    clearConditions: [{ region: "Any", count: 4 }],
    rewards: [
      { id: "s01", items: [makeRewardItem("bronzeVault", 1)], legendPoints: 1000 },
      { id: "s02", items: [makeRewardItem("wildFragment", 10)], legendPoints: 1000 },
      { id: "s03", items: [makeRewardItem("wildFragment", 10)], legendPoints: 1000 },
      { id: "s04", items: [makeRewardItem("wildFragment", 10)], legendPoints: 1000 },
    ],
    sourceUrl: "https://wiki.leagueoflegends.com/en-us/LoR:World_Adventures/The_Swift_Scout",
  },
  // LoL Data Dragon 16.24.1 / LoR R0027
  {
    id: "miss-fortune-world",
    wikiId: "missfortuneWorld",
    campaign: "world",
    mapRegion: "Bilgewater",
    regions: ["Bilgewater"],
    name: { ko: "현상금 사냥꾼", en: "The Bounty Hunter" },
    boss: {
      id: "02BW022",
      ko: "미스 포츈",
      en: "Miss Fortune",
      portrait: "/lor/champions/240/02BW022.webp",
    },
    stars: 0.5,
    xp: 100,
    clearConditions: [{ region: "Any", count: 4 }],
    rewards: [
      { id: "s01", items: [makeRewardItem("wildFragment", 10)], legendPoints: 1000 },
      { id: "s02", items: [makeRewardItem("wildFragment", 10)], legendPoints: 1000 },
      { id: "s03", items: [makeRewardItem("wildFragment", 10)], legendPoints: 1000 },
      { id: "s04", items: [makeRewardItem("wildFragment", 10)], legendPoints: 1000 },
    ],
    sourceUrl: "https://wiki.leagueoflegends.com/en-us/LoR:World_Adventures/The_Bounty_Hunter",
  },
  // LoL Data Dragon 16.24.1
  {
    id: "garen-world",
    wikiId: "garenWorld",
    campaign: "world",
    mapRegion: "Demacia",
    regions: ["Demacia"],
    name: { ko: "데마시아의 힘", en: "The Might of Demacia" },
    boss: {
      id: "01DE012",
      ko: "가렌",
      en: "Garen",
      portrait: "/lor/champions/240/01DE012.webp",
    },
    stars: 1,
    xp: 305,
    clearConditions: [{ region: "Any", count: 1 }],
    rewards: [
      { id: "s01", items: [makeRewardItem("bronzeVault", 1)], legendPoints: 1500 },
    ],
    sourceUrl: "https://wiki.leagueoflegends.com/en-us/LoR:World_Adventures/The_Might_of_Demacia",
  },
  // LoL Data Dragon 16.24.1
  {
    id: "lulu-world",
    wikiId: "luluWorld",
    campaign: "world",
    mapRegion: "Ionia",
    regions: ["Ionia"],
    name: { ko: "요정 마법사", en: "The Fae Sorceress" },
    boss: {
      id: "03IO002",
      ko: "룰루",
      en: "Lulu",
      portrait: "/lor/adventures/bosses/03IO002.webp",
    },
    stars: 1,
    xp: 305,
    clearConditions: [{ region: "Any", count: 1 }],
    rewards: [
      { id: "s01", items: [makeRewardItem("bronzeVault", 1)], legendPoints: 1500 },
    ],
    sourceUrl: "https://wiki.leagueoflegends.com/en-us/LoR:World_Adventures/The_Fae_Sorceress",
  },
  // LoL 공식 칭호 '자운의 고삐 풀린 분노'(The Uncaged Wrath of Zaun)의 LoR 단축형. 한국어 인게임 정확한 표기는 추가 확인 권장
  {
    id: "warwick-world",
    wikiId: "warwickWorld",
    campaign: "world",
    mapRegion: "PiltoverZaun",
    regions: ["PiltoverZaun"],
    name: { ko: "자운의 분노", en: "The Wrath of Zaun" },
    boss: {
      id: "98PZ001",
      ko: "워윅",
      en: "Warwick",
      portrait: "/lor/champions/240/98PZ001.webp",
    },
    stars: 1,
    xp: 210,
    clearConditions: [{ region: "Any", count: 4 }],
    rewards: [
      { id: "s01", items: [makeRewardItem("wildFragment", 10)], legendPoints: 1500 },
      { id: "s02", items: [makeRewardItem("wildFragment", 10)], legendPoints: 1000 },
      { id: "s03", items: [makeRewardItem("wildFragment", 10)], legendPoints: 1000 },
      { id: "s04", items: [makeRewardItem("wildFragment", 10)], legendPoints: 1000 },
    ],
    sourceUrl: "https://wiki.leagueoflegends.com/en-us/LoR:World_Adventures/The_Wrath_of_Zaun",
  },
  // LoL Data Dragon 16.24.1 / LoR FP0033
  {
    id: "gangplank-world",
    wikiId: "gangplankWorld",
    campaign: "world",
    mapRegion: "Bilgewater",
    regions: ["Bilgewater"],
    name: { ko: "바다의 무법자", en: "The Saltwater Scourge" },
    boss: {
      id: "02BW032",
      ko: "갱플랭크",
      en: "Gangplank",
      portrait: "/lor/adventures/bosses/02BW032.webp",
    },
    stars: 1.5,
    xp: 605,
    specialRules: ["Blood and Sweat"],
    clearConditions: [{ region: "Any", count: 7 }],
    rewards: [
      { id: "s01", items: [makeRewardItem("bronzeVault", 1)], legendPoints: 1000 },
      { id: "s02", items: [makeRewardItem("bronzeReliquary", 1)], legendPoints: 1000 },
      { id: "s03", items: [makeRewardItem("silverReliquary", 1)], legendPoints: 1000 },
      { id: "s04", items: [makeRewardItem("silverReliquary", 1)], legendPoints: 1000 },
      { id: "s05", items: [makeRewardItem("silverReliquary", 1)], legendPoints: 1000 },
      { id: "s06", items: [makeRewardItem("silverReliquary", 1)], legendPoints: 1000 },
      { id: "s07", items: [makeRewardItem("silverReliquary", 1)], legendPoints: 1000 },
    ],
    sourceUrl: "https://wiki.leagueoflegends.com/en-us/LoR:World_Adventures/The_Saltwater_Scourge",
  },
  // LoL Data Dragon 16.24.1
  {
    id: "ezreal-world",
    wikiId: "ezrealWorld",
    campaign: "world",
    mapRegion: "PiltoverZaun",
    regions: ["PiltoverZaun"],
    name: { ko: "무모한 탐험가", en: "The Prodigal Explorer" },
    boss: {
      id: "01PZ036",
      ko: "이즈리얼",
      en: "Ezreal",
      portrait: "/lor/adventures/bosses/01PZ036.webp",
    },
    stars: 1.5,
    xp: 605,
    specialRules: ["I Never Miss"],
    clearConditions: [{ region: "Any", count: 7 }],
    rewards: [
      { id: "s01", items: [makeRewardItem("bronzeVault", 1)], legendPoints: 1000 },
      { id: "s02", items: [makeRewardItem("bronzeReliquary", 1)], legendPoints: 1000 },
      { id: "s03", items: [makeRewardItem("silverReliquary", 1)], legendPoints: 1000 },
      { id: "s04", items: [makeRewardItem("silverReliquary", 1)], legendPoints: 1000 },
      { id: "s05", items: [makeRewardItem("silverReliquary", 1)], legendPoints: 1000 },
      { id: "s06", items: [makeRewardItem("silverReliquary", 1)], legendPoints: 1000 },
      { id: "s07", items: [makeRewardItem("silverReliquary", 1)], legendPoints: 1000 },
    ],
    sourceUrl: "https://wiki.leagueoflegends.com/en-us/LoR:World_Adventures/The_Prodigal_Explorer",
  },
  // LoL Data Dragon 16.24.1
  {
    id: "zed-world",
    wikiId: "zedWorld",
    campaign: "world",
    mapRegion: "Ionia",
    regions: ["Ionia"],
    name: { ko: "그림자의 주인", en: "The Master of Shadows" },
    boss: {
      id: "01IO009",
      ko: "제드",
      en: "Zed",
      portrait: "/lor/adventures/bosses/01IO009.webp",
    },
    stars: 2,
    xp: 985,
    xpAlt: 1110,
    specialRules: ["Embrace The Shadows"],
    clearConditions: [{ region: "Any", count: 7 }, { region: "Demacia", count: 1 }],
    rewards: [
      { id: "s01", items: [makeRewardItem("bronzeVault", 1)], legendPoints: 1000 },
      { id: "s02", items: [makeRewardItem("bronzeReliquary", 1)], legendPoints: 1000 },
      { id: "s03", items: [makeRewardItem("silverReliquary", 1)], legendPoints: 1000 },
      { id: "s04", items: [makeRewardItem("goldVault", 1)], legendPoints: 1000 },
      { id: "s05", items: [makeRewardItem("goldVault", 1)], legendPoints: 1000 },
      { id: "s06", items: [makeRewardItem("goldVault", 1)], legendPoints: 1000 },
      { id: "s07", items: [makeRewardItem("goldVault", 1)], legendPoints: 1000 },
      { id: "s08", items: [makeRewardItem("goldVault", 1)], legendPoints: 1000 },
    ],
    sourceUrl: "https://wiki.leagueoflegends.com/en-us/LoR:World_Adventures/The_Master_of_Shadows",
  },
  // LoL Data Dragon 16.24.1
  {
    id: "nautilus-world",
    wikiId: "nautilusWorld",
    campaign: "world",
    mapRegion: "Bilgewater",
    regions: ["Bilgewater"],
    name: { ko: "심해의 타이탄", en: "The Titan of the Depths" },
    boss: {
      id: "02BW053",
      ko: "노틸러스",
      en: "Nautilus",
      portrait: "/lor/champions/240/02BW053.webp",
    },
    stars: 2,
    xp: 985,
    specialRules: ["Echoes From The Deep"],
    clearConditions: [{ region: "Any", count: 7 }, { region: "PiltoverZaun", count: 1 }],
    rewards: [
      { id: "s01", items: [makeRewardItem("bronzeVault", 1)], legendPoints: 1000 },
      { id: "s02", items: [makeRewardItem("bronzeReliquary", 1)], legendPoints: 1000 },
      { id: "s03", items: [makeRewardItem("silverReliquary", 1)], legendPoints: 1000 },
      { id: "s04", items: [makeRewardItem("goldVault", 1)], legendPoints: 1000 },
      { id: "s05", items: [makeRewardItem("goldVault", 1)], legendPoints: 1000 },
      { id: "s06", items: [makeRewardItem("goldVault", 1)], legendPoints: 1000 },
      { id: "s07", items: [makeRewardItem("goldVault", 1)], legendPoints: 1000 },
      { id: "s08", items: [makeRewardItem("goldVault", 1)], legendPoints: 1000 },
    ],
    sourceUrl: "https://wiki.leagueoflegends.com/en-us/LoR:World_Adventures/The_Titan_of_the_Depths",
  },
  // LoL Data Dragon 16.24.1 / LoR P0439
  {
    id: "darius-world",
    wikiId: "dariusWorld",
    campaign: "world",
    mapRegion: "Noxus",
    regions: ["Noxus"],
    name: { ko: "녹서스의 실력자", en: "The Hand of Noxus" },
    boss: {
      id: "01NX038",
      ko: "다리우스",
      en: "Darius",
      portrait: "/lor/champions/240/01NX038.webp",
    },
    stars: 2,
    xp: 985,
    specialRules: ["Age of Conquest"],
    clearConditions: [{ region: "Any", count: 5 }, { region: "BandleCity", count: 1 }, { region: "Noxus", count: 1 }, { region: "Demacia", count: 1 }],
    rewards: [
      { id: "s01", items: [makeRewardItem("goldVault", 1)], legendPoints: 1000 },
      { id: "s02", items: [makeRewardItem("goldVault", 1)], legendPoints: 1000 },
      { id: "s03", items: [makeRewardItem("goldVault", 1)], legendPoints: 1000 },
      { id: "s04", items: [makeRewardItem("goldVault", 1)], legendPoints: 1000 },
      { id: "s05", items: [makeRewardItem("goldVault", 1)], legendPoints: 1000 },
      { id: "s06", items: [makeRewardItem("goldVault", 1)], legendPoints: 1000 },
      { id: "s07", items: [makeRewardItem("goldVault", 1)], legendPoints: 1000 },
      { id: "s08", items: [makeRewardItem("goldVault", 1)], legendPoints: 1000 },
    ],
    sourceUrl: "https://wiki.leagueoflegends.com/en-us/LoR:World_Adventures/The_Hand_of_Noxus",
  },
  // 인게임 확인('기계화의 전령관', LoL 리워크 이전 공식 칭호 The Machine Herald와 일치)
  {
    id: "viktor-world",
    wikiId: "viktorWorld",
    campaign: "world",
    mapRegion: "PiltoverZaun",
    regions: ["PiltoverZaun"],
    name: { ko: "기계화의 전령관", en: "The Machine Herald" },
    boss: {
      id: "03PZ003",
      ko: "빅토르",
      en: "Viktor",
      portrait: "/lor/champions/240/03PZ003.webp",
    },
    stars: 2.5,
    xp: 1245,
    xpAlt: 1425,
    specialRules: ["Utmost Efficiency"],
    clearConditions: [{ region: "Any", count: 1 }, { region: "Bilgewater", count: 2 }, { region: "Noxus", count: 1 }, { region: "BandleCity", count: 1 }, { region: "Demacia", count: 1 }, { region: "Ionia", count: 1 }, { region: "Targon", count: 1 }],
    rewards: [
      { id: "s01", items: [makeRewardItem("silverReliquary", 1)], legendPoints: 1000 },
      { id: "s02", items: [makeRewardItem("silverReliquary", 1)], legendPoints: 1000 },
      { id: "s03", items: [makeRewardItem("goldVault", 1)], legendPoints: 2000 },
      { id: "s04", items: [makeRewardItem("platinumVault", 1)], legendPoints: 1500 },
      { id: "s05", items: [makeRewardItem("platinumVault", 1)], legendPoints: 1500 },
      { id: "s06", items: [makeRewardItem("platinumVault", 1)], legendPoints: 1500 },
      { id: "s07", items: [makeRewardItem("platinumVault", 1)], legendPoints: 1500 },
      { id: "s08", items: [makeRewardItem("platinumVault", 1)], legendPoints: 1500 },
    ],
    sourceUrl: "https://wiki.leagueoflegends.com/en-us/LoR:World_Adventures/The_Machine_Herald",
  },
  // LoL Data Dragon 16.24.1. 위키 누락 8번째 조건(아이오니아 1칸)은 실게임 확인으로 보완
  {
    id: "draven-world",
    wikiId: "dravenWorld",
    campaign: "world",
    mapRegion: "Noxus",
    regions: ["Noxus"],
    name: { ko: "화려한 처형자", en: "The Glorious Executioner" },
    boss: {
      id: "01NX020",
      ko: "드레이븐",
      en: "Draven",
      portrait: "/lor/adventures/bosses/01NX020.webp",
    },
    stars: 2.5,
    xp: 1425,
    specialRules: ["Fan Favorite"],
    clearConditions: [{ region: "Any", count: 1 }, { region: "Ionia", count: 1 }, { region: "Runeterra", count: 1 }, { region: "Targon", count: 1 }, { region: "Noxus", count: 1 }, { region: "PiltoverZaun", count: 1 }, { region: "ShadowIsles", count: 1 }, { region: "Shurima", count: 1 }],
    rewards: [
      { id: "s01", items: [makeRewardItem("silverReliquary", 1)], legendPoints: 1000 },
      { id: "s02", items: [makeRewardItem("silverReliquary", 1)], legendPoints: 1000 },
      { id: "s03", items: [makeRewardItem("goldVault", 1)], legendPoints: 2000 },
      { id: "s04", items: [makeRewardItem("platinumVault", 1)], legendPoints: 1500 },
      { id: "s05", items: [makeRewardItem("platinumVault", 1)], legendPoints: 1500 },
      { id: "s06", items: [makeRewardItem("platinumVault", 1)], legendPoints: 1500 },
      { id: "s07", items: [makeRewardItem("platinumVault", 1)], legendPoints: 1500 },
      { id: "s08", items: [makeRewardItem("platinumVault", 1)], legendPoints: 1500 },
    ],
    sourceUrl: "https://wiki.leagueoflegends.com/en-us/LoR:World_Adventures/The_Glorious_Executioner",
  },
  // 모험명: playruneterra.com/ko-kr 검색 결과 표기 확인(JS 렌더링 페이지라 원문 직접 대조는 미완료). 모험 선택 화면 표식은 인게임에서 영혼의 꽃 티모(98SB031)로 확인
  {
    id: "blossoms-world",
    wikiId: "blossomsWorld",
    campaign: "world",
    mapRegion: "Ionia",
    regions: ["SpiritBlossom", "Ionia"],
    name: { ko: "꽃과 버섯", en: "Blossoms and Mushrooms" },
    boss: {
      id: "98SB031",
      ko: "영혼의 꽃 티모",
      en: "Spirit Blossom Teemo",
      portrait: "/lor/champions/240/98SB031.webp",
    },
    stars: 2.5,
    xp: 1425,
    specialRules: ["Incorrigible Prankster"],
    clearConditions: [{ region: "BandleCity", count: 1 }, { region: "Ionia", count: 1 }, { region: "Runeterra", count: 1 }, { region: "ShadowIsles", count: 1 }, { region: "Ionia", count: 1 }, { region: "SpiritBlossom", count: 1 }, { region: "Targon", count: 1 }, { region: "Shurima", count: 1 }],
    rewards: [
      { id: "s01", items: [makeRewardItem("platinumVault", 1)], legendPoints: 1000 },
      { id: "s02", items: [makeRewardItem("platinumVault", 1)], legendPoints: 1000 },
      { id: "s03", items: [makeRewardItem("platinumVault", 1)], legendPoints: 1000 },
      { id: "s04", items: [makeRewardItem("platinumVault", 1)], legendPoints: 1000 },
      { id: "s05", items: [makeRewardItem("platinumVault", 1)], legendPoints: 1000 },
      { id: "s06", items: [makeRewardItem("platinumVault", 1)], legendPoints: 1000 },
      { id: "s07", items: [makeRewardItem("platinumVault", 1)], legendPoints: 1000 },
      { id: "s08", items: [makeRewardItem("platinumVault", 1)], legendPoints: 1000 },
    ],
    sourceUrl: "https://wiki.leagueoflegends.com/en-us/LoR:World_Adventures/Blossoms_and_Mushrooms",
  },
  // LoL Data Dragon 16.24.1
  {
    id: "kaisa-world",
    wikiId: "kaisaWorld",
    campaign: "world",
    mapRegion: "Shurima",
    regions: ["Shurima"],
    name: { ko: "공허의 딸", en: "Daughter of the Void" },
    boss: {
      id: "06SH009",
      ko: "카이사",
      en: "Kai'Sa",
      portrait: "/lor/champions/240/06SH009.webp",
    },
    stars: 3,
    xp: 1925,
    specialRules: ["Endless Adaptation"],
    clearConditions: [{ region: "Any", count: 1 }, { region: "Shurima", count: 1 }, { region: "ShadowIsles", count: 1 }, { region: "Bilgewater", count: 1 }, { region: "PiltoverZaun", count: 1 }, { region: "BandleCity", count: 1 }, { region: "Targon", count: 1 }, { region: "Freljord", count: 1 }],
    rewards: [
      { id: "s01", items: [makeRewardItem("silverReliquary", 1)], legendPoints: 1500 },
      { id: "s02", items: [makeRewardItem("goldVault", 1)], legendPoints: 1500 },
      { id: "s03", items: [makeRewardItem("goldVault", 1)], legendPoints: 1500 },
      { id: "s04", items: [makeRewardItem("silverStarVessel", 1, { region: "Shurima" })], legendPoints: 1500 },
      { id: "s05", items: [makeRewardItem("silverStarVessel", 1, { region: "Demacia" })], legendPoints: 1500 },
      { id: "s06", items: [makeRewardItem("silverStarVessel", 1, { region: "Ionia" })], legendPoints: 1500 },
      { id: "s07", items: [makeRewardItem("silverStarVessel", 1, { region: "Noxus" })], legendPoints: 1500 },
      { id: "s08", items: [makeRewardItem("silverStarVessel", 1, { region: "ShadowIsles" })], legendPoints: 1500 },
    ],
    sourceUrl: "https://wiki.leagueoflegends.com/en-us/LoR:World_Adventures/Daughter_of_the_Void",
  },
  // 라이엇 7.6 한국어 패치노트 본문 확인('파도 아래 심연의 목소리'). 위키 불일치: 메인(2026-06-13)은 조건 6칸(BWSIPZMTBC--)에 맞춰 보상 6단계, 하위 페이지는 4단계(실버 별 용기) 누락으로 5단계
  {
    id: "nagakabouros-world",
    wikiId: "nagakabourosWorld",
    campaign: "world",
    mapRegion: "Bilgewater",
    regions: ["Bilgewater"],
    name: { ko: "파도 아래 심연의 목소리", en: "The Deep Voice Below the Waves" },
    boss: {
      id: "06BW011",
      ko: "나가카보로스",
      en: "Nagakabouros",
      portrait: "/lor/adventures/bosses/06BW011.webp",
    },
    stars: 3,
    xp: 2475,
    specialRules: ["Goddess of Motion"],
    clearConditions: [{ region: "Bilgewater", count: 1 }, { region: "ShadowIsles", count: 1 }, { region: "PiltoverZaun", count: 1 }, { region: "Targon", count: 1 }, { region: "BandleCity", count: 1 }, { region: "Any", count: 1 }],
    rewards: [
      { id: "s01", items: [makeRewardItem("championFragment", 40, { championSlug: "illaoi", championName: { ko: "일라오이", en: "Illaoi" } })], legendPoints: 1500 },
      { id: "s02", items: [makeRewardItem("silverReliquary", 1)], legendPoints: 1500 },
      { id: "s03", items: [makeRewardItem("goldVault", 1)], legendPoints: 1500 },
      { id: "s04", items: [makeRewardItem("silverStarVessel", 1, { region: "Bilgewater" })], legendPoints: 1500 },
      { id: "s05", items: [makeRewardItem("gemstone", 100, { region: "Bilgewater" })], legendPoints: 2000 },
      { id: "s06", items: [makeRewardItem("stardust", 1000)], legendPoints: 3000 },
    ],
    sourceUrl: "https://wiki.leagueoflegends.com/en-us/LoR:World_Adventures/The_Deep_Voice_Below_the_Waves",
  },
  // 인게임 확인('영혼을 거두는 자', LoL 칭호 '지옥의 간수'와 다른 LoR 모험 제목)
  {
    id: "thresh-world",
    wikiId: "threshWorld",
    campaign: "world",
    mapRegion: "ShadowIsles",
    regions: ["ShadowIsles"],
    name: { ko: "영혼을 거두는 자", en: "The Collector of Souls" },
    boss: {
      id: "01SI052",
      ko: "쓰레쉬",
      en: "Thresh",
      portrait: "/lor/champions/240/01SI052.webp",
    },
    stars: 3,
    xp: 1925,
    specialRules: ["Tethered Spirits"],
    clearConditions: [{ region: "Any", count: 1 }, { region: "Targon", count: 1 }, { region: "Freljord", count: 1 }, { region: "Shurima", count: 1 }, { region: "Runeterra", count: 1 }, { region: "Demacia", count: 1 }, { region: "Ionia", count: 1 }, { region: "Noxus", count: 1 }, { region: "ShadowIsles", count: 1 }],
    rewards: [
      { id: "s01", items: [makeRewardItem("silverReliquary", 1)], legendPoints: 1500 },
      { id: "s02", items: [makeRewardItem("goldVault", 1)], legendPoints: 1500 },
      { id: "s03", items: [makeRewardItem("goldVault", 1)], legendPoints: 1500 },
      { id: "s04", items: [makeRewardItem("silverStarVessel", 1, { region: "Bilgewater" })], legendPoints: 1500 },
      { id: "s05", items: [makeRewardItem("silverStarVessel", 1, { region: "PiltoverZaun" })], legendPoints: 1500 },
      { id: "s06", items: [makeRewardItem("silverStarVessel", 1, { region: "BandleCity" })], legendPoints: 1500 },
      { id: "s07", items: [makeRewardItem("silverStarVessel", 1, { region: "Targon" })], legendPoints: 1500 },
      { id: "s08", items: [makeRewardItem("silverStarVessel", 1, { region: "Freljord" })], legendPoints: 1500 },
      { id: "s09", items: [makeRewardItem("silverStarVessel", 1, { region: "Runeterra" })], legendPoints: 1500 },
    ],
    sourceUrl: "https://wiki.leagueoflegends.com/en-us/LoR:World_Adventures/The_Collector_of_Souls",
  },
  // LoR Data Dragon 7.12 P0360 (Dragonsire = 고룡)
  {
    id: "elder-dragon-world",
    wikiId: "elderdragonWorld",
    campaign: "world",
    mapRegion: "Targon",
    regions: ["Targon"],
    name: { ko: "고룡", en: "The Dragonsire" },
    boss: {
      id: "08RU014",
      ko: "장로 드래곤",
      en: "Elder Dragon",
      portrait: "/lor/champions/240/08RU014.webp",
    },
    stars: 3,
    xp: 1925,
    specialRules: ["Dragon's Wrath"],
    clearConditions: [{ region: "Runeterra", count: 1 }, { region: "Shurima", count: 1 }, { region: "BandleCity", count: 1 }, { region: "Ionia", count: 1 }, { region: "Noxus", count: 1 }, { region: "Demacia", count: 1 }, { region: "Freljord", count: 1 }, { region: "Bilgewater", count: 1 }],
    rewards: [
      { id: "s01", items: [makeRewardItem("wildFragment", 15)], legendPoints: 1500 },
      { id: "s02", items: [makeRewardItem("silverStarVessel", 1)], legendPoints: 1500 },
      { id: "s03", items: [makeRewardItem("wildFragment", 15)], legendPoints: 1500 },
      { id: "s04", items: [makeRewardItem("silverStarVessel", 1)], legendPoints: 1500 },
      { id: "s05", items: [makeRewardItem("wildFragment", 15)], legendPoints: 1500 },
      { id: "s06", items: [makeRewardItem("silverStarVessel", 1)], legendPoints: 1500 },
      { id: "s07", items: [makeRewardItem("wildFragment", 15)], legendPoints: 1500 },
      { id: "s08", items: [makeRewardItem("goldStarVessel", 1)], legendPoints: 1500 },
    ],
    sourceUrl: "https://wiki.leagueoflegends.com/en-us/LoR:World_Adventures/The_Dragonsire",
  },
  // LoL Data Dragon 16.24.1. 위키 불일치: 3단계 플래티넘 금고 전설 포인트가 메인 2000, 하위 페이지 3000 (하위 페이지가 2025-08-19 14:05로 5분 뒤 수정되었으나 메인의 일관된 수정 흐름을 참고해 메인 2000 채택)
  {
    id: "galio-world",
    wikiId: "galioWorld",
    campaign: "world",
    mapRegion: "Demacia",
    regions: ["Demacia"],
    name: { ko: "위대한 석상", en: "The Colossus" },
    boss: {
      id: "05DE009",
      ko: "갈리오",
      en: "Galio",
      portrait: "/lor/adventures/bosses/05DE009.webp",
    },
    stars: 3.5,
    xp: 3100,
    specialRules: ["Withstand"],
    clearConditions: [{ region: "Any", count: 2 }, { region: "Runeterra", count: 1 }, { region: "Bilgewater", count: 1 }, { region: "PiltoverZaun", count: 1 }, { region: "Demacia", count: 1 }, { region: "Targon", count: 1 }, { region: "Ionia", count: 1 }],
    rewards: [
      { id: "s01", items: [makeRewardItem("silverVault", 1)], legendPoints: 2000 },
      { id: "s02", items: [makeRewardItem("goldVault", 1)], legendPoints: 2000 },
      { id: "s03", items: [makeRewardItem("platinumVault", 1)], legendPoints: 2000 },
      { id: "s04", items: [makeRewardItem("silverStarVessel", 1, { region: "Shurima" })], legendPoints: 1500 },
      { id: "s05", items: [makeRewardItem("silverStarVessel", 1, { region: "BandleCity" })], legendPoints: 1500 },
      { id: "s06", items: [makeRewardItem("silverStarVessel", 1, { region: "Freljord" })], legendPoints: 1500 },
      { id: "s07", items: [makeRewardItem("silverStarVessel", 1, { region: "Noxus" })], legendPoints: 1500 },
      { id: "s08", items: [makeRewardItem("silverStarVessel", 1, { region: "ShadowIsles" })], legendPoints: 1500 },
    ],
    sourceUrl: "https://wiki.leagueoflegends.com/en-us/LoR:World_Adventures/The_Colossus",
  },
  // LoL Data Dragon 16.24.1
  {
    id: "fiddlesticks-world",
    wikiId: "fiddlesticksWorld",
    campaign: "world",
    mapRegion: "ShadowIsles",
    regions: ["ShadowIsles"],
    name: { ko: "오래된 공포", en: "The Ancient Fear" },
    boss: {
      id: "98RU004",
      ko: "피들스틱",
      en: "Fiddlesticks",
      portrait: "/lor/champions/240/98RU004.webp",
    },
    stars: 3.5,
    xp: 3015,
    specialRules: ["Jumpscare"],
    clearConditions: [{ region: "BandleCity", count: 1 }, { region: "Bilgewater", count: 1 }, { region: "Demacia", count: 1 }, { region: "Freljord", count: 1 }, { region: "Ionia", count: 1 }, { region: "Targon", count: 1 }, { region: "Noxus", count: 1 }, { region: "PiltoverZaun", count: 1 }, { region: "Runeterra", count: 1 }, { region: "ShadowIsles", count: 1 }, { region: "Shurima", count: 1 }],
    rewards: [
      { id: "s01", items: [makeRewardItem("goldStarVessel", 1, { region: "Demacia" })], legendPoints: 1500 },
      { id: "s02", items: [makeRewardItem("goldStarVessel", 1, { region: "Ionia" })], legendPoints: 1500 },
      { id: "s03", items: [makeRewardItem("goldStarVessel", 1, { region: "PiltoverZaun" })], legendPoints: 1500 },
      { id: "s04", items: [makeRewardItem("goldStarVessel", 1, { region: "Noxus" })], legendPoints: 1500 },
      { id: "s05", items: [makeRewardItem("goldStarVessel", 1, { region: "ShadowIsles" })], legendPoints: 1500 },
      { id: "s06", items: [makeRewardItem("goldStarVessel", 1, { region: "Freljord" })], legendPoints: 1500 },
      { id: "s07", items: [makeRewardItem("goldStarVessel", 1, { region: "Bilgewater" })], legendPoints: 1500 },
      { id: "s08", items: [makeRewardItem("goldStarVessel", 1, { region: "Targon" })], legendPoints: 1500 },
      { id: "s09", items: [makeRewardItem("goldStarVessel", 1, { region: "Shurima" })], legendPoints: 1500 },
      { id: "s10", items: [makeRewardItem("goldStarVessel", 1, { region: "BandleCity" })], legendPoints: 1500 },
      { id: "s11", items: [makeRewardItem("goldStarVessel", 1, { region: "Runeterra" })], legendPoints: 1500 },
    ],
    sourceUrl: "https://wiki.leagueoflegends.com/en-us/LoR:World_Adventures/The_Ancient_Fear",
  },
  // playruneterra.com/ko-kr 검색 결과 표기 확인(JS 렌더링 페이지라 원문 직접 대조는 미완료)
  {
    id: "heist-world",
    wikiId: "heistWorld",
    campaign: "world",
    mapRegion: "Shurima",
    regions: ["Shurima"],
    name: { ko: "위대한 강탈", en: "The Grand Heist" },
    boss: {
      id: "01PZ036",
      ko: "타락한 이즈리얼",
      en: "Ezreal, Corrupted",
      portrait: "/lor/adventures/bosses/01PZ036.webp",
    },
    stars: 3.5,
    xp: 1935,
    specialRules: ["A Killer Among Us"],
    clearConditions: [{ region: "BandleCity", count: 1 }, { region: "Bilgewater", count: 1 }, { region: "Demacia", count: 1 }, { region: "Freljord", count: 1 }, { region: "Ionia", count: 1 }, { region: "Targon", count: 1 }, { region: "Noxus", count: 1 }, { region: "PiltoverZaun", count: 1 }, { region: "Runeterra", count: 1 }, { region: "ShadowIsles", count: 1 }, { region: "Shurima", count: 1 }],
    rewards: [
      { id: "s01", items: [makeRewardItem("goldStarVessel", 1, { region: "Demacia" })], legendPoints: 1500 },
      { id: "s02", items: [makeRewardItem("goldStarVessel", 1, { region: "Ionia" })], legendPoints: 1500 },
      { id: "s03", items: [makeRewardItem("goldStarVessel", 1, { region: "PiltoverZaun" })], legendPoints: 1500 },
      { id: "s04", items: [makeRewardItem("goldStarVessel", 1, { region: "Noxus" })], legendPoints: 1500 },
      { id: "s05", items: [makeRewardItem("goldStarVessel", 1, { region: "ShadowIsles" })], legendPoints: 1500 },
      { id: "s06", items: [makeRewardItem("goldStarVessel", 1, { region: "Freljord" })], legendPoints: 1500 },
      { id: "s07", items: [makeRewardItem("goldStarVessel", 1, { region: "Bilgewater" })], legendPoints: 1500 },
      { id: "s08", items: [makeRewardItem("goldStarVessel", 1, { region: "Targon" })], legendPoints: 1500 },
      { id: "s09", items: [makeRewardItem("goldStarVessel", 1, { region: "Shurima" })], legendPoints: 1500 },
      { id: "s10", items: [makeRewardItem("goldStarVessel", 1, { region: "BandleCity" })], legendPoints: 1500 },
      { id: "s11", items: [makeRewardItem("goldStarVessel", 1, { region: "Runeterra" })], legendPoints: 1500 },
    ],
    sourceUrl: "https://wiki.leagueoflegends.com/en-us/LoR:World_Adventures/The_Grand_Heist",
  },
  // LoL Data Dragon 16.24.1
  {
    id: "asol-world",
    wikiId: "asolWorld",
    campaign: "world",
    mapRegion: "Targon",
    regions: ["Targon"],
    name: { ko: "별의 창조자", en: "The Star Forger" },
    boss: {
      id: "03MT087",
      ko: "아우렐리온 솔",
      en: "Aurelion Sol",
      portrait: "/lor/champions/240/03MT087.webp",
    },
    stars: 4,
    xp: 4505,
    specialRules: ["Legendary Climb"],
    clearConditions: [{ region: "Any", count: 1 }, { region: "Targon", count: 1 }, { region: "Demacia", count: 1 }, { region: "Bilgewater", count: 1 }, { region: "Runeterra", count: 1 }, { region: "Shurima", count: 1 }, { region: "BandleCity", count: 1 }, { region: "Freljord", count: 1 }, { region: "Noxus", count: 1 }, { region: "ShadowIsles", count: 1 }, { region: "Runeterra", count: 1 }],
    rewards: [
      { id: "s01", items: [makeRewardItem("goldVault", 1), makeRewardItem("stardust", 1000)], legendPoints: 2000 },
      { id: "s02", items: [makeRewardItem("silverReliquary", 1)], legendPoints: 2000 },
      { id: "s03", items: [makeRewardItem("platinumVault", 1)], legendPoints: 3000 },
      { id: "s04", items: [makeRewardItem("silverReliquary", 1)], legendPoints: 2000 },
      { id: "s05", items: [makeRewardItem("platinumVault", 1), makeRewardItem("silverReliquary", 1)], legendPoints: 2000 },
      { id: "s06", items: [makeRewardItem("silverStarVessel", 1, { region: "Bilgewater" })], legendPoints: 1500 },
      { id: "s07", items: [makeRewardItem("silverStarVessel", 1, { region: "PiltoverZaun" })], legendPoints: 1500 },
      { id: "s08", items: [makeRewardItem("silverStarVessel", 1, { region: "Demacia" })], legendPoints: 1500 },
      { id: "s09", items: [makeRewardItem("silverStarVessel", 1, { region: "Ionia" })], legendPoints: 1500 },
      { id: "s10", items: [makeRewardItem("silverStarVessel", 1, { region: "Noxus" })], legendPoints: 1500 },
      { id: "s11", items: [makeRewardItem("silverStarVessel", 1, { region: "ShadowIsles" })], legendPoints: 1500 },
    ],
    sourceUrl: "https://wiki.leagueoflegends.com/en-us/LoR:World_Adventures/The_Star_Forger",
  },
  // LoL Data Dragon 16.24.1
  {
    id: "yasuo-world",
    wikiId: "yasuoWorld",
    campaign: "world",
    mapRegion: "Ionia",
    regions: ["Ionia"],
    name: { ko: "용서받지 못한 자", en: "The Unforgiven" },
    boss: {
      id: "01IO015",
      ko: "야스오",
      en: "Yasuo",
      portrait: "/lor/champions/240/01IO015.webp",
    },
    stars: 4.5,
    xp: 4470,
    specialRules: ["Windswept Wanderers", "Deadly"],
    clearConditions: [{ region: "Any", count: 2 }, { region: "Ionia", count: 2 }, { region: "ShadowIsles", count: 1 }],
    rewards: [
      { id: "s01", items: [makeRewardItem("championFragment", 40, { championSlug: "yasuo", championName: { ko: "야스오", en: "Yasuo" } })], legendPoints: 2000 },
      { id: "s02", items: [makeRewardItem("stardust", 1000)], legendPoints: 2000 },
      { id: "s03", items: [makeRewardItem("platinumVault", 1)], legendPoints: 2000 },
      { id: "s04", items: [makeRewardItem("stardust", 1000)], legendPoints: 2000 },
      { id: "s05", items: [makeRewardItem("goldStarVessel", 1, { region: "Ionia" })], legendPoints: 2000 },
    ],
    sourceUrl: "https://wiki.leagueoflegends.com/en-us/LoR:World_Adventures/The_Unforgiven",
  },
  // 인게임 확인('서리 마녀', LoL 칭호 '얼음 마녀'와 다른 LoR 모험 제목)
  {
    id: "lissandra-world",
    wikiId: "lissandraWorld",
    campaign: "world",
    mapRegion: "Freljord",
    regions: ["Freljord"],
    name: { ko: "서리 마녀", en: "The Frost Witch" },
    boss: {
      id: "04FR005",
      ko: "리산드라",
      en: "Lissandra",
      portrait: "/lor/champions/240/04FR005.webp",
    },
    stars: 5,
    xp: 4360,
    xpAlt: 5925,
    specialRules: ["Terrors of True Ice"],
    clearConditions: [{ region: "Any", count: 5 }, { region: "BandleCity", count: 1 }, { region: "Bilgewater", count: 1 }, { region: "Demacia", count: 1 }, { region: "Freljord", count: 1 }, { region: "Ionia", count: 1 }, { region: "Targon", count: 1 }, { region: "Noxus", count: 1 }, { region: "PiltoverZaun", count: 1 }, { region: "Runeterra", count: 1 }, { region: "ShadowIsles", count: 1 }, { region: "Shurima", count: 1 }],
    rewards: [
      { id: "s01", items: [makeRewardItem("stardust", 1000)], legendPoints: 2000 },
      { id: "s02", items: [makeRewardItem("stardust", 1000)], legendPoints: 2000 },
      { id: "s03", items: [makeRewardItem("stardust", 1000)], legendPoints: 2000 },
      { id: "s04", items: [makeRewardItem("stardust", 1000)], legendPoints: 2000 },
      { id: "s05", items: [makeRewardItem("goldReliquary", 1)], legendPoints: 2000 },
      { id: "s06", items: [makeRewardItem("goldStarVessel", 1, { region: "ShadowIsles" })], legendPoints: 2000 },
      { id: "s07", items: [makeRewardItem("goldStarVessel", 1, { region: "Shurima" })], legendPoints: 2000 },
      { id: "s08", items: [makeRewardItem("goldStarVessel", 1, { region: "Runeterra" })], legendPoints: 2000 },
      { id: "s09", items: [makeRewardItem("goldStarVessel", 1, { region: "PiltoverZaun" })], legendPoints: 2000 },
      { id: "s10", items: [makeRewardItem("goldStarVessel", 1, { region: "Noxus" })], legendPoints: 2000 },
      { id: "s11", items: [makeRewardItem("goldStarVessel", 1, { region: "Targon" })], legendPoints: 2000 },
      { id: "s12", items: [makeRewardItem("goldStarVessel", 1, { region: "Ionia" })], legendPoints: 2000 },
      { id: "s13", items: [makeRewardItem("goldStarVessel", 1, { region: "Freljord" })], legendPoints: 2000 },
      { id: "s14", items: [makeRewardItem("goldStarVessel", 1, { region: "Demacia" })], legendPoints: 2000 },
      { id: "s15", items: [makeRewardItem("goldStarVessel", 1, { region: "Bilgewater" })], legendPoints: 2000 },
      { id: "s16", items: [makeRewardItem("goldStarVessel", 1, { region: "BandleCity" })], legendPoints: 2000 },
    ],
    sourceUrl: "https://wiki.leagueoflegends.com/en-us/LoR:World_Adventures/The_Frost_Witch",
  },
  // LoL Data Dragon 16.24.1
  {
    id: "swain-world",
    wikiId: "swainWorld",
    campaign: "world",
    mapRegion: "Noxus",
    regions: ["Noxus"],
    name: { ko: "녹서스 대장군", en: "The Noxian Grand General" },
    boss: {
      id: "02NX007",
      ko: "스웨인",
      en: "Swain",
      portrait: "/lor/champions/240/02NX007.webp",
    },
    stars: 5,
    xp: 5230,
    specialRules: ["Unending Siege", "Deadly"],
    clearConditions: [{ region: "Any", count: 2 }, { region: "PiltoverZaun", count: 1 }, { region: "Ionia", count: 1 }, { region: "Demacia", count: 1 }],
    rewards: [
      { id: "s01", items: [makeRewardItem("championFragment", 40, { championSlug: "swain", championName: { ko: "스웨인", en: "Swain" } })], legendPoints: 2000 },
      { id: "s02", items: [makeRewardItem("stardust", 1000)], legendPoints: 2000 },
      { id: "s03", items: [makeRewardItem("platinumVault", 1)], legendPoints: 2000 },
      { id: "s04", items: [makeRewardItem("stardust", 1000)], legendPoints: 2000 },
      { id: "s05", items: [makeRewardItem("goldStarVessel", 1, { region: "Noxus" })], legendPoints: 2000 },
    ],
    sourceUrl: "https://wiki.leagueoflegends.com/en-us/LoR:World_Adventures/The_Noxian_Grand_General",
  },
  // LoL Data Dragon 16.24.1
  {
    id: "fizz-nightmare",
    wikiId: "fizzNightmare",
    campaign: "nightmare",
    mapRegion: "Bilgewater",
    regions: ["Bilgewater"],
    name: { ko: "대양의 말썽꾸러기", en: "The Tidal Trickster" },
    boss: {
      id: "02BW046",
      ko: "피즈",
      en: "Fizz",
      portrait: "/lor/adventures/bosses/02BW046.webp",
    },
    stars: 4.5,
    xp: 5230,
    specialRules: ["Surging Tides", "Deadly"],
    clearConditions: [{ region: "Bilgewater", count: 2 }, { region: "BandleCity", count: 1 }, { region: "Any", count: 2 }],
    rewards: [
      { id: "s01", items: [makeRewardItem("wildFragment", 20)], legendPoints: 3000 },
      { id: "s02", items: [makeRewardItem("platinumVault", 1)], legendPoints: 3000 },
      { id: "s03", items: [makeRewardItem("wildFragment", 20)], legendPoints: 3000 },
      { id: "s04", items: [makeRewardItem("platinumVault", 1)], legendPoints: 3000 },
      { id: "s05", items: [makeRewardItem("goldStarVessel", 1, { region: "Bilgewater" })], legendPoints: 3000 },
    ],
    sourceUrl: "https://wiki.leagueoflegends.com/en-us/LoR:Nightmare_Adventures/The_Tidal_Trickster",
  },
  // LoL Data Dragon 16.24.1
  {
    id: "viego-nightmare",
    wikiId: "viegoNightmare",
    campaign: "nightmare",
    mapRegion: "ShadowIsles",
    regions: ["ShadowIsles"],
    name: { ko: "몰락한 왕", en: "The Ruined King" },
    boss: {
      id: "04SI055",
      ko: "비에고",
      en: "Viego",
      portrait: "/lor/champions/240/04SI055.webp",
    },
    stars: 5,
    xp: 6030,
    specialRules: ["Shifting Mists", "Deadly"],
    clearConditions: [{ region: "ShadowIsles", count: 2 }, { region: "Shurima", count: 1 }, { region: "Any", count: 2 }],
    rewards: [
      { id: "s01", items: [makeRewardItem("championFragment", 40, { championSlug: "viego", championName: { ko: "비에고", en: "Viego" } })], legendPoints: 4000 },
      { id: "s02", items: [makeRewardItem("platinumVault", 1)], legendPoints: 4000 },
      { id: "s03", items: [makeRewardItem("wildFragment", 20)], legendPoints: 4000 },
      { id: "s04", items: [makeRewardItem("platinumVault", 1)], legendPoints: 4000 },
      { id: "s05", items: [makeRewardItem("goldStarVessel", 1, { region: "ShadowIsles" })], legendPoints: 4000 },
    ],
    sourceUrl: "https://wiki.leagueoflegends.com/en-us/LoR:Nightmare_Adventures/The_Ruined_King",
  },
  // 라이엇 7.6 한국어 패치노트 본문 확인('파도 아래 심연의 목소리')
  {
    id: "nagakabouros-nightmare",
    wikiId: "nagakabourosNightmare",
    campaign: "nightmare",
    mapRegion: "Bilgewater",
    regions: ["Bilgewater"],
    name: { ko: "파도 아래 심연의 목소리", en: "The Deep Voice Below the Waves" },
    boss: {
      id: "06BW011",
      ko: "나가카보로스",
      en: "Nagakabouros",
      portrait: "/lor/adventures/bosses/06BW011.webp",
    },
    stars: 6,
    xp: 5230,
    specialRules: ["Goddess of Motion II", "Deadly"],
    clearConditions: [{ region: "Any", count: 2 }, { region: "Bilgewater", count: 3 }],
    rewards: [
      { id: "s01", items: [makeRewardItem("goldStarVessel", 1, { region: "Bilgewater" })], legendPoints: 8000 },
      { id: "s02", items: [makeRewardItem("goldStarVessel", 1, { region: "Bilgewater" })], legendPoints: 8000 },
      { id: "s03", items: [makeRewardItem("gemstone", 250, { region: "Bilgewater" })], legendPoints: 10000 },
      { id: "s04", items: [makeRewardItem("glory", 300)], legendPoints: 10000 },
      { id: "s05", items: [makeRewardItem("diamondVault", 1)], legendPoints: 10000 },
    ],
    sourceUrl: "https://wiki.leagueoflegends.com/en-us/LoR:Nightmare_Adventures/The_Deep_Voice_Below_the_Waves",
  },
  // LoL Data Dragon 16.24.1
  {
    id: "fiddlesticks-nightmare",
    wikiId: "fiddlesticksNightmare",
    campaign: "nightmare",
    mapRegion: "ShadowIsles",
    regions: ["ShadowIsles"],
    name: { ko: "오래된 공포", en: "The Ancient Fear" },
    boss: {
      id: "98RU004",
      ko: "피들스틱",
      en: "Fiddlesticks",
      portrait: "/lor/champions/240/98RU004.webp",
    },
    stars: 6.5,
    xp: 6030,
    specialRules: ["Jumpscare", "Deadly"],
    clearConditions: [{ region: "Runeterra", count: 2 }, { region: "PiltoverZaun", count: 1 }, { region: "Any", count: 2 }],
    rewards: [
      { id: "s01", items: [makeRewardItem("championFragment", 40, { championSlug: "fiddlesticks", championName: { ko: "피들스틱", en: "Fiddlesticks" } })], legendPoints: 8000 },
      { id: "s02", items: [makeRewardItem("platinumVault", 1)], legendPoints: 8000 },
      { id: "s03", items: [makeRewardItem("wildFragment", 20)], legendPoints: 8000 },
      { id: "s04", items: [makeRewardItem("platinumVault", 1)], legendPoints: 8000 },
      { id: "s05", items: [makeRewardItem("goldStarVessel", 1, { region: "Runeterra" })], legendPoints: 8000 },
    ],
    sourceUrl: "https://wiki.leagueoflegends.com/en-us/LoR:Nightmare_Adventures/The_Ancient_Fear",
  },
  {
    id: "zoe",
    wikiId: "zoeNightmare",
    campaign: "nightmare",
    mapRegion: "Targon",
    regions: ["Targon"],
    name: zoeMeta.name,
    boss: {
      id: zoeMeta.boss,
      ko: "조이",
      en: "Zoe",
      portrait: `/lor/champions/240/${zoeMeta.boss}.webp`,
    },
    stars: zoeMeta.stars,
    xp: 11970,
    specialRules: ["Durability", "Time For Friendship"],
    clearConditions: [],
    rewards: zoeRewardSteps,
    variableSlots: true,
    guideSlug: "zoe",
    sourceUrl: "https://wiki.leagueoflegends.com/en-us/LoR:Nightmare_Adventures/With_Friends_Like_These...",
  },
  // 출처: LoR Wiki (LoR:Champion_Campaigns 및 각 하위 페이지), Riot Data Dragon 7.12
  {
    id: "garen-campaign-2",
    wikiId: "garenCampaign2",
    campaign: "champion",
    mapRegion: "PiltoverZaun",
    regions: ["PiltoverZaun"],
    name: { ko: "전사의 심장", en: "The Heart of a Warrior" },
    boss: {
      id: "01PZ040",
      ko: "징크스",
      en: "Jinx",
      portrait: "/lor/champions/240/01PZ040.webp",
    },
    stars: 2,
    xp: 985,
    requiredChampion: {
      slug: "garen",
      id: "01DE012",
      ko: "가렌",
      en: "Garen",
      stars: 2,
    },
    clearConditions: [{ region: "Any", count: 1 }],
    rewards: [
      {
        id: "s01",
        items: [makeCampaignRelic("R0036"), makeRewardItem("wildFragment", 5)],
        legendPoints: 3000,
      },
    ],
    sourceUrl:
      "https://wiki.leagueoflegends.com/en-us/LoR:Champion_Campaigns/The_Heart_of_a_Warrior",
  },
  {
    id: "jinx-campaign-2",
    wikiId: "jinxCampaign2",
    campaign: "champion",
    mapRegion: "Noxus",
    regions: ["Noxus"],
    name: { ko: "난폭한 말괄량이 (2부)", en: "The Loose Cannon (Pt. 2)" },
    boss: {
      id: "01NX038",
      ko: "다리우스",
      en: "Darius",
      portrait: "/lor/champions/240/01NX038.webp",
    },
    stars: 2,
    xp: 985,
    requiredChampion: {
      slug: "jinx",
      id: "01PZ040",
      ko: "징크스",
      en: "Jinx",
      stars: 2,
    },
    clearConditions: [{ region: "Any", count: 1 }],
    rewards: [
      {
        id: "s01",
        items: [makeCampaignRelic("R0040"), makeRewardItem("wildFragment", 5)],
        legendPoints: 3000,
      },
    ],
    sourceUrl:
      "https://wiki.leagueoflegends.com/en-us/LoR:Champion_Campaigns/The_Loose_Cannon_(Pt._2)",
  },
  {
    id: "darius-campaign-2",
    wikiId: "dariusCampaign2",
    campaign: "champion",
    mapRegion: "Ionia",
    regions: ["Ionia"],
    name: { ko: "녹서스의 힘", en: "The Might of Noxus" },
    boss: {
      id: "01IO041",
      ko: "카르마",
      en: "Karma",
      portrait: "/lor/adventures/bosses/01IO041.webp",
    },
    stars: 2,
    xp: 985,
    requiredChampion: {
      slug: "darius",
      id: "01NX038",
      ko: "다리우스",
      en: "Darius",
      stars: 2,
    },
    clearConditions: [{ region: "Any", count: 1 }],
    rewards: [
      {
        id: "s01",
        items: [makeCampaignRelic("R0001"), makeRewardItem("wildFragment", 5)],
        legendPoints: 3000,
      },
    ],
    sourceUrl:
      "https://wiki.leagueoflegends.com/en-us/LoR:Champion_Campaigns/The_Might_of_Noxus",
  },
  {
    id: "vi-campaign-2",
    wikiId: "viCampaign2",
    campaign: "champion",
    mapRegion: "Noxus",
    regions: ["Noxus"],
    name: { ko: "폭력 교환 프로그램", en: "The Beatdown Exchange Program" },
    boss: {
      id: "02NX007",
      ko: "스웨인",
      en: "Swain",
      portrait: "/lor/champions/240/02NX007.webp",
    },
    stars: 2,
    xp: 985,
    requiredChampion: {
      slug: "vi",
      id: "02PZ008",
      ko: "바이",
      en: "Vi",
      stars: 2,
    },
    clearConditions: [{ region: "Any", count: 1 }],
    rewards: [
      {
        id: "s01",
        items: [makeCampaignRelic("R0020"), makeRewardItem("wildFragment", 5)],
        legendPoints: 3000,
      },
    ],
    sourceUrl:
      "https://wiki.leagueoflegends.com/en-us/LoR:Champion_Campaigns/The_Beatdown_Exchange_Program",
  },
  {
    id: "miss-fortune-campaign-2",
    wikiId: "missFortuneCampaign2",
    campaign: "champion",
    mapRegion: "Ionia",
    regions: ["Ionia"],
    name: { ko: "바람을 따라서", en: "Following the Wind" },
    boss: {
      id: "01IO015",
      ko: "야스오",
      en: "Yasuo",
      portrait: "/lor/champions/240/01IO015.webp",
    },
    stars: 2,
    xp: 985,
    requiredChampion: {
      slug: "miss-fortune",
      id: "02BW022",
      ko: "미스 포츈",
      en: "Miss Fortune",
      stars: 2,
    },
    clearConditions: [{ region: "Any", count: 1 }],
    rewards: [
      {
        id: "s01",
        items: [makeCampaignRelic("R0031"), makeRewardItem("wildFragment", 5)],
        legendPoints: 3000,
      },
    ],
    sourceUrl:
      "https://wiki.leagueoflegends.com/en-us/LoR:Champion_Campaigns/Following_the_Wind",
  },
  {
    id: "lux-campaign-2",
    wikiId: "luxCampaign2",
    campaign: "champion",
    mapRegion: "PiltoverZaun",
    regions: ["PiltoverZaun"],
    name: { ko: "마법사의 짐 (2부)", en: "A Mage's Burden (Pt. 2)" },
    boss: {
      id: "01PZ036",
      ko: "이즈리얼",
      en: "Ezreal",
      portrait: "/lor/adventures/bosses/01PZ036.webp",
    },
    stars: 2,
    xp: 985,
    requiredChampion: {
      slug: "lux",
      id: "01DE042",
      ko: "럭스",
      en: "Lux",
      stars: 2,
    },
    clearConditions: [{ region: "Any", count: 1 }],
    rewards: [
      {
        id: "s01",
        items: [makeCampaignRelic("R0017"), makeRewardItem("wildFragment", 5)],
        legendPoints: 3000,
      },
    ],
    sourceUrl:
      "https://wiki.leagueoflegends.com/en-us/LoR:Champion_Campaigns/A_Mage%27s_Burden_(Pt._2)",
  },
  {
    id: "jhin-campaign-2",
    wikiId: "jhinCampaign2",
    campaign: "champion",
    mapRegion: "Ionia",
    regions: ["Ionia"],
    name: { ko: "간섭과 살인", en: "The Meddlers, The Murder" },
    boss: {
      id: "06IO003",
      ko: "무대 담당자",
      en: "The Stagehand",
      portrait: "/lor/adventures/bosses/06IO003.webp",
    },
    stars: 2,
    xp: 1005,
    requiredChampion: {
      slug: "jhin",
      id: "06RU002",
      ko: "진",
      en: "Jhin",
      stars: 2,
    },
    clearConditions: [{ region: "Any", count: 1 }],
    rewards: [
      {
        id: "s01",
        items: [makeCampaignRelic("R0013"), makeRewardItem("wildFragment", 5)],
        legendPoints: 3000,
      },
    ],
    sourceUrl:
      "https://wiki.leagueoflegends.com/en-us/LoR:Champion_Campaigns/The_Meddlers,_The_Murder",
  },
  {
    id: "yasuo-campaign-2",
    wikiId: "yasuoCampaign2",
    campaign: "champion",
    mapRegion: "Bilgewater",
    regions: ["Bilgewater"],
    name: { ko: "편지", en: "The Letter" },
    boss: {
      id: "02BW032",
      ko: "갱플랭크",
      en: "Gangplank",
      portrait: "/lor/adventures/bosses/02BW032.webp",
    },
    stars: 2,
    xp: 985,
    requiredChampion: {
      slug: "yasuo",
      id: "01IO015",
      ko: "야스오",
      en: "Yasuo",
      stars: 2,
    },
    clearConditions: [{ region: "Any", count: 1 }],
    rewards: [
      {
        id: "s01",
        items: [makeCampaignRelic("R0034"), makeRewardItem("wildFragment", 5)],
        legendPoints: 3000,
      },
    ],
    sourceUrl:
      "https://wiki.leagueoflegends.com/en-us/LoR:Champion_Campaigns/The_Letter",
  },
  {
    id: "lee-sin-campaign-2",
    wikiId: "leeSinCampaign2",
    campaign: "champion",
    mapRegion: "Bilgewater",
    regions: ["Bilgewater"],
    name: { ko: "방랑하는 영혼", en: "The Spirit Wanders" },
    boss: {
      id: "02BW046",
      ko: "피즈",
      en: "Fizz",
      portrait: "/lor/adventures/bosses/02BW046.webp",
    },
    stars: 2,
    xp: 985,
    requiredChampion: {
      slug: "lee-sin",
      id: "02IO006",
      ko: "리 신",
      en: "Lee Sin",
      stars: 2,
    },
    clearConditions: [{ region: "Any", count: 1 }],
    rewards: [
      {
        id: "s01",
        items: [makeCampaignRelic("R0012"), makeRewardItem("wildFragment", 5)],
        legendPoints: 3000,
      },
    ],
    sourceUrl:
      "https://wiki.leagueoflegends.com/en-us/LoR:Champion_Campaigns/The_Spirit_Wanders",
  },
  {
    id: "bard-campaign-2",
    wikiId: "bardCampaign2",
    campaign: "champion",
    mapRegion: "Bilgewater",
    regions: ["Bilgewater"],
    name: { ko: "룬테라의 노래", en: "Song of Runeterra" },
    boss: {
      id: "03BW004",
      ko: "탐 켄치",
      en: "Tahm Kench",
      portrait: "/lor/champions/240/03BW004.webp",
    },
    stars: 2,
    xp: 985,
    requiredChampion: {
      slug: "bard",
      id: "06RU001",
      ko: "바드",
      en: "Bard",
      stars: 2,
    },
    clearConditions: [{ region: "Any", count: 1 }],
    rewards: [
      {
        id: "s01",
        items: [makeCampaignRelic("R0037"), makeRewardItem("wildFragment", 5)],
        legendPoints: 3000,
      },
    ],
    sourceUrl:
      "https://wiki.leagueoflegends.com/en-us/LoR:Champion_Campaigns/Song_of_Runeterra",
  },
  {
    id: "illaoi-campaign-2",
    wikiId: "illaoiCampaign2",
    campaign: "champion",
    mapRegion: "Demacia",
    regions: ["Demacia"],
    name: { ko: "부흐루의 부름 (2부)", en: "The Buhru's Calling (Pt. 2)" },
    boss: {
      id: "04SI055",
      ko: "비에고",
      en: "Viego",
      portrait: "/lor/champions/240/04SI055.webp",
    },
    stars: 2,
    xp: 985,
    requiredChampion: {
      slug: "illaoi",
      id: "06BW006",
      ko: "일라오이",
      en: "Illaoi",
      stars: 2,
    },
    clearConditions: [{ region: "Any", count: 1 }],
    rewards: [
      {
        id: "s01",
        items: [makeCampaignRelic("R0014"), makeRewardItem("wildFragment", 5)],
        legendPoints: 3000,
      },
    ],
    sourceUrl:
      "https://wiki.leagueoflegends.com/en-us/LoR:Champion_Campaigns/The_Buhru%27s_Calling_(Pt._2)",
  },
  {
    id: "annie-campaign-2",
    wikiId: "annieCampaign2",
    campaign: "champion",
    mapRegion: "Ionia",
    regions: ["Ionia"],
    name: { ko: "동쪽으로 간 애니", en: "Annie Goes East" },
    boss: {
      id: "03IO002",
      ko: "룰루",
      en: "Lulu",
      portrait: "/lor/adventures/bosses/03IO002.webp",
    },
    stars: 2,
    xp: 860,
    xpAlt: 985,
    requiredChampion: {
      slug: "annie",
      id: "06NX012",
      ko: "애니",
      en: "Annie",
      stars: 2,
    },
    clearConditions: [{ region: "Any", count: 1 }],
    rewards: [
      {
        id: "s01",
        items: [
          makeCampaignRelic("R0041", {
            ko: "녹색숲 그늘잎",
            en: "Greenglade Shadeleaf",
            koTip:
              "지원: 이 유닛으로부터 지원을 받는 아군에게 포착 불가 효과를 부여합니다.",
            enTip: "Support: Grant my supported ally Elusive.",
          }),
          makeRewardItem("wildFragment", 5),
        ],
        legendPoints: 3000,
      },
    ],
    sourceUrl:
      "https://wiki.leagueoflegends.com/en-us/LoR:Champion_Campaigns/Annie_Goes_East",
  },
];
