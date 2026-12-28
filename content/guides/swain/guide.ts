import { zoePost, zoeSource } from "@/content/adventures/zoe-source";
import type { SourceId } from "@/content/sources";
import powerGlossary from "@/content/glossary/powers.generated.json";
import type { Build, PowerPick } from "../types";

export const revision = {
  version: "1.3.3",
  patch: "7.12",
  reviewedAt: "2026-12-28",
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
  powers: ["riotPowers", "dcinsideNoxus", "runeterraRelicsSwain"],
} as const satisfies Record<string, readonly SourceId[]>;

export const builds = [
  {
    title: "첫 라운드에 스웨인 소환",
    id: "early",
    condition: "1성부터 / 첫 라운드에 스웨인이 손에 있어야 합니다.",
    priority: "general",
    stage: { star: 1, reason: "비용을 줄이는 유물을 두 개 장착하세요. 첫 손패에 스웨인이 있다면 첫 라운드에 내세요." },
    sources: ["dcinsideNoxus"],
    slots: ["R0104", "R0065", "R0012"],
    tip: "까마귀 군대가 첫 라운드에 약탈 조건을 채우면 두 유물의 비용 감소가 겹칩니다. 마나 1로 스웨인을 낸 뒤, 회복한 주문 마나로 상대의 첫 유닛을 정리하세요. 장전된 화약이 없다면 천벌자리의 보물을 두 개 써도 됩니다.",
  },
  {
    title: "역조 포대로 적 유닛 정리",
    id: "barrage",
    condition: "5성 또는 시작 마나 3 이상 / 6성에서 광역 피해 강화",
    priority: "consensus",
    stage: { star: 5, reason: "시작 마나가 3이면 비용 감소 유물 하나를 역조 포대로 바꿀 수 있습니다. 첫 라운드부터 포탄 세례로 적을 정리하세요." },
    sources: [
      "dcinsideNoxus",
      { title: "RuneterraRelics 스웨인", url: "https://runeterrarelics.com/champions/swain/#build-turn-1-nuke" },
    ],
    slots: ["R0104", "R0034", "R0065"],
    tip: "시작 마나가 3이면 첫 라운드에 바로 낼 수 있습니다. 포탄 세례가 적에게 맞도록 상대가 먼저 유닛을 낼 때까지 기다리세요. 6성에서는 한 발이 다른 적에게도 피해를 줍니다.",
  },
  {
    id: "zoe",
    title: "조이 모험 첫 라운드 소환",
    adventures: ["zoe"],
    zoeEvidence: "guides",
    condition: "10성 조이 / 시작 마나 3 이상",
    priority: "consensus",
    slots: ["R0104", "R0111", "R0065"],
    sources: [
      zoePost(682887),
      zoePost(677810),
      zoeSource(3, 6, 721),
      { title: "YouTube", url: "https://www.youtube.com/watch?v=va5G-enaVs0" },
      "dcinsideNoxus",
      { title: "RuneterraRelics 스웨인", url: "https://runeterrarelics.com/champions/swain/#build-zoe-specialized-10-star" },
    ],
    tip: "일반 전투에서는 까마귀 군대로 약탈을 켜고 3마나로 스웨인을 내세요. 최종전은 두 챔피언이 넥서스 피해를 막으니 대형 화기로 강화한 주문으로 적 챔피언부터 처치하세요.",
  },
  {
    id: "spell-burn",
    title: "만능 카드로 광역 피해",
    adventures: ["zoe"],
    zoeEvidence: "guides",
    condition: "10성 조이 / 주문 피해",
    priority: "consensus",
    slots: ["R0123", "R0134", "R0111"],
    sources: [
      zoePost(682887),
      zoePost(677810),
      zoeSource(1, 6, 730),
      "dcinsideNoxus",
      { title: "RuneterraRelics 스웨인", url: "https://runeterrarelics.com/champions/swain/#build-spell-burn" },
    ],
    tip: "만능 카드에서 레드 카드를 골라 적 유닛과 넥서스에 피해를 주세요. 대형 화기로 피해를 높이고 이글거리는 광휘로 강화한 주문을 쓰면서 다음 카드를 뽑으세요.",
  },
  {
    title: "희귀 유물로 포탄 세례",
    id: "rare-barrage",
    condition: "별 등급 무관 / 넥서스에 피해를 준 뒤 마나 3 필요",
    priority: "accessible",
    sources: ["dcinsideNoxus"],
    slots: ["R0038", "R0034", "R0012"],
    tip: "군단 파괴 공작원으로 적 넥서스에 먼저 피해를 주면 같은 라운드에 약탈 비용 감소와 역조 포대를 활용할 수 있습니다. 스웨인을 바로 내기 어렵다면 저비용 유닛으로 막으며 비전투 피해를 쌓으세요.",
  },
  {
    id: "budget",
    title: "희귀 유물로 1마나 소환",
    condition: "별 등급 무관 / 천벌자리의 보물 2개 필요",
    priority: "accessible",
    slots: ["R0012", "R0012", "R0038"],
    sources: ["runeterraRelicsSwain"],
    tip: "첫 손패에 스웨인과 군단 파괴 공작원을 함께 남기세요. 공작원의 공격 스킬로 넥서스에 피해를 준 라운드에 스웨인을 마나 1로 내세요. 관리자의 관문 부수기는 소환 후에 발동하므로 첫 비용 감소는 직접 준비해야 합니다.",
  },
] as const satisfies readonly Build[];

export const growth = [
  [
    "3성 먼저",
    "매 라운드 추가 피해를 줄 기회가 한 번에서 세 번으로 늘어납니다. 저비용 주문을 연달아 써서 적 유닛을 정리하세요.",
  ],
  [
    "5성은 첫 라운드 마나가 부족할 때",
    "역조 포대와 장전된 화약을 쓰면 비용을 줄인 뒤에도 마나 3이 필요합니다. 비용 감소 유물 두 개로 이미 마나 1에 소환한다면 첫 소환 시점은 같습니다.",
  ],
  [
    "3성 이후 목표는 6성",
    "주문이나 스킬로 적 하나에게 피해를 주면 다른 모든 적도 같은 피해를 받습니다. 3성의 추가 피해도 함께 들어가므로 저비용 주문 한 장으로도 적 여럿을 정리할 수 있습니다.",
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
    "적의 처치 주문에 대비하기",
    "상대에게 마나가 남았다면 저비용 유닛부터 내세요. 스웨인이 바로 제거돼도 버틸 수 있도록 방어할 유닛을 남겨 두세요.",
  ],
  [
    "모험 중 선택",
    "주문 비용을 줄이는 능력을 우선하세요. 불점술의 반향 노드를 열었다면 새로 얻는 저비용 주문으로 넥서스도 압박할 수 있습니다. 비싼 주문만 고르면 3성에서 세 번 모두 활용하기 어렵습니다.",
  ],
];

const pickPower = (
  id: keyof typeof powerGlossary,
  note: string,
  core = false,
): PowerPick => {
  const { name, effect, rarity } = powerGlossary[id];
  return {
    id,
    name,
    effect,
    rarity: rarity as PowerPick["rarity"],
    note,
    ...(core && { core }),
  };
};

export const powers: readonly PowerPick[] = [
  pickPower("P0444", "죽음의 손길로 유닛과 넥서스에 주는 피해가 모두 늘어 스웨인의 레벨 업에 필요한 비전투 피해를 빨리 채울 수 있습니다."),
  pickPower(
    "P0104",
    "매 라운드 저비용 단검으로 비전투 피해와 넥서스 압박을 이어 갈 수 있습니다. 스웨인의 별의 힘 피해 증가와 레벨 업, 뒷줄 기절 연계를 매 턴 쉽게 발동합니다.",
    true,
  ),
  pickPower(
    "P0223",
    "죽음의 손길이나 성난 화염불꽃처럼 직전에 쓴 핵심 번 주문을 다음 라운드에 다시 쓸 수 있어 추가 드로우 없이도 꾸준히 비전투 피해를 주고 적을 정리합니다.",
  ),
  pickPower(
    "P0113",
    "죽음의 손길과 모험에서 새로 얻은 주문 비용이 줄어들어 한 라운드에 여러 장을 연달아 쓸 수 있습니다. 특히 3성에서 매 라운드 3회 추가 피해를 끝까지 활용하기 좋습니다.",
    true,
  ),
  pickPower(
    "P0111",
    "매 라운드 주문 마나를 채워 주므로 초반 유닛 전개와 제어 주문을 동시에 챙기기 수월합니다. 스웨인을 1라운드에 소환하는 조합에서도 마나 여유가 크게 늘어납니다.",
    true,
  ),
  pickPower(
    "P0326",
    "모든 피해 주문과 스킬의 기본 피해가 2 늘어납니다. 적 넥서스 체력이 아직 많이 남아 있는 초반에도 비전투 피해 누적과 처치가 빨라집니다.",
  ),
  pickPower(
    "P0683",
    "단검이나 작은 스킬 피해까지 최소 4 피해로 끌어올립니다. 조이 같은 방어적 인카운터에서 피해 감소 효과를 뚫고 넥서스 압박과 필드 정리를 밀어붙이기 좋습니다.",
  ),
];

export const powersNote =
  "우울을 부여하는 능력이나 유물(예: 벡스 관련 효과)은 피하세요. 우울은 피해를 대체하므로 스웨인의 피해 트리거와 6성 광역 피해가 발동하지 않습니다.";
