import type { SourceId } from "@/content/sources";
import type { relics } from "@/content/glossary/relics";

export const revision = {
  version: "1.1.2",
  patch: "7.12",
  reviewedAt: "2026-12-16",
};
export const references = {
  overview: ["dcinsideNoxus", "riotSet2", "riotPowers"],
  growth: [
    "wikiSwain",
    "riotPowers",
    "riotItems",
    "runeterraRelicsSwain",
    "redditSpending",
  ],
  acquisition: ["redditProgression", "fandomRelics", "riotRelics"],
} as const satisfies Record<string, readonly SourceId[]>;

type RelicId = keyof typeof relics;
type Build = {
  id: string;
  title: string;
  slots: [RelicId, RelicId, RelicId];
  condition: string;
  tip: string;
  sources: SourceId[];
};
export const builds = [
  {
    title: "첫 라운드에 스웨인 소환",
    id: "early",
    condition: "1성부터 / 첫 라운드에 스웨인이 손에 있어야 합니다.",
    sources: ["dcinsideNoxus"],
    slots: ["R0104", "R0065", "R0012"],
    tip: "까마귀 군대가 첫 라운드에 약탈 조건을 채우면 두 유물의 비용 감소가 겹칩니다. 마나 1로 스웨인을 낸 뒤, 회복한 주문 마나로 상대의 첫 유닛을 정리하세요. 장전된 화약이 없다면 천벌자리의 보물을 두 개 써도 됩니다.",
  },
  {
    title: "역조 포대로 적 유닛 정리",
    id: "barrage",
    condition:
      "첫 라운드 소환은 5성 또는 시작 마나 3 이상 / 6성에서 광역 피해 강화",
    sources: ["runeterraRelicsSwain"],
    slots: ["R0104", "R0034", "R0065"],
    tip: "시작 마나가 3이면 첫 라운드에 바로 낼 수 있습니다. 포탄 세례가 적에게 맞도록 상대가 먼저 유닛을 낼 때까지 기다리세요. 6성에서는 한 발이 다른 적에게도 피해를 줍니다.",
  },
  {
    title: "희귀 유물로 포탄 세례",
    id: "rare-barrage",
    condition: "별 등급 무관 / 넥서스에 피해를 준 뒤 마나 3 필요",
    sources: ["dcinsideNoxus"],
    slots: ["R0038", "R0034", "R0012"],
    tip: "군단 파괴 공작원으로 적 넥서스에 먼저 피해를 주면 같은 라운드에 약탈 할인과 역조 포대를 활용할 수 있습니다. 스웨인을 바로 내기 어렵다면 저비용 유닛으로 막으며 비전투 피해를 쌓으세요.",
  },

  {
    id: "budget",
    title: "희귀 유물로 1마나 소환",
    condition: "별 등급 무관 / 천벌자리의 보물 2개 필요",
    slots: ["R0012", "R0012", "R0038"],
    sources: ["runeterraRelicsSwain"],
    tip: "첫 손패에 스웨인과 군단 파괴 공작원을 함께 남기세요. 공작원의 공격 스킬로 넥서스에 피해를 준 라운드에 스웨인을 마나 1로 내세요. 관리자의 관문 부수기는 소환 후에 발동하므로 첫 할인은 직접 준비해야 합니다.",
  },
] as const satisfies Build[];

export const growth = [
  [
    "3성 먼저",
    "매 라운드 추가 피해를 받을 기회가 한 번에서 세 번으로 늘어납니다. 저비용 주문을 연달아 써서 적 유닛을 정리하세요.",
  ],
  [
    "5성은 첫 라운드 마나가 부족할 때",
    "역조 포대와 장전된 화약을 쓰면 할인 후에도 마나 3이 필요합니다. 할인 유물 두 개로 이미 마나 1에 소환한다면 첫 소환 시점은 같습니다.",
  ],
  [
    "6성은 다수의 적을 상대할 때",
    "단일 대상 주문 한 장으로 다른 적까지 정리할 수 있습니다. 적이 하나뿐이면 추가로 맞을 유닛이 없어 효과가 작습니다.",
  ],
];
export const acquisition =
  "희귀 유물부터 모은다면 리 신의 2성 캠페인에서 천벌자리의 보물을, 야스오의 2성 캠페인에서 역조 포대를 얻을 수 있습니다. 보물이 하나라면 역조 포대 조합부터 사용하세요.";
export const overview = {
  headline: "적 넥서스를 먼저 노리세요",
  intro:
    "스웨인은 적 넥서스의 체력을 깎을수록 주문과 스킬이 강해집니다. 1성에서는 적 넥서스가 체력을 10 잃었다면 매 라운드 첫 주문이나 스킬이 피해를 2 더 줍니다.",
  win: "비전투 피해를 14 누적해 스웨인을 레벨 업시키세요. 이후 적 넥서스에 비전투 피해를 주면 뒷줄의 가장 강한 적이 기절해 공격할 길이 열립니다.",
};
export const tactics = [
  [
    "첫 손패",
    "군단 파괴 공작원과 죽음의 손길을 우선 남기세요. 먼저 수비해야 한다면 거미 보초로 공격을 늦추거나 집거미로 방어할 유닛을 늘리세요.",
  ],
  [
    "공격 순서",
    "스웨인이 레벨 업했다면 공격 전에 죽음의 손길로 기절을 유도하세요. 스웨인이 넥서스를 타격하면 모든 적 유닛과 적 넥서스에 피해를 3 입힙니다.",
  ],
  [
    "제거기에 대비하기",
    "상대에게 마나가 남았다면 저비용 유닛부터 내세요. 스웨인이 바로 제거돼도 버틸 수 있도록 방어할 유닛을 남겨 두세요.",
  ],
  [
    "모험 중 선택",
    "주문 비용을 줄이는 능력을 우선하세요. 불점술의 반향 노드를 열었다면 새로 얻는 저비용 주문으로 넥서스도 압박할 수 있습니다. 비싼 주문만 고르면 3성의 세 번을 활용하기 어렵습니다.",
  ],
];
