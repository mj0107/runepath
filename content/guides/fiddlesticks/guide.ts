import { zoePost, zoeSource } from "@/content/adventures/zoe-source";
import powerGlossary from "@/content/glossary/powers.generated.json";
import type { Build, PowerPick } from "../types";

const glossary = powerGlossary as Record<
  string,
  { name: string; effect: string; rarity: string }
>;

function pickPower(id: string, reason: string, core = false): PowerPick {
  return {
    id,
    ...glossary[id],
    rarity: glossary[id]?.rarity as PowerPick["rarity"],
    note: reason,
    ...(core && { core }),
  };
}

export const revision = {
  version: "1.1.6",
  patch: "7.12",
  reviewedAt: "2026-12-28",
};
export const references = {
  overview: ["dcinsideRuneterra", "riotTpoc", "riotPowers"],
  growth: [
    "wikiFiddlesticks",
    "riotPowers",
    "riotItems",
    "runeterraRelicsFiddlesticks",
  ],
  acquisition: [
    "riotRelics",
    "dcinsideRuneterra",
    "runeterraRelicsFiddlesticks",
  ],
  powers: ["riotPowers"],
} as const;
export const overview = {
  headline: "적 덱을 비우고 악몽으로 전장을 채우세요",
  intro:
    "피들스틱은 적 덱 깊숙이 악몽으로 들어갑니다. 첫 손패에서 피들스틱을 찾기보다 적 넥서스를 칠 수 있는 가벼운 유닛부터 확보하세요.",
  win: "공포 선사로 적 덱을 줄이면서 악몽에 심긴 아군을 불러냅니다. 적 덱이 15장 이하가 되면 피들스틱이 레벨 업합니다. 상대가 빈 덱에서 카드를 뽑아야 할 때까지 버티면 이길 수 있습니다.",
};
export const tactics = [
  [
    "첫 손패",
    "비용 1인 도사리는 악몽과 초반에 방어할 유닛을 남기세요. 첫 손패의 무거운 주문은 돌려보내세요. 충격과 공포를 쓴다면 비용이 1인 유닛을 여러 장 확보하세요.",
  ],
  [
    "첫 공격",
    "1~2성에서는 아군이 적 넥서스를 직접 타격해야 합니다. 상대가 막을 수 있는 수보다 공격 유닛을 하나 더 준비하세요. 3성부터는 공격 스킬로 적 넥서스에 준 피해도 인정됩니다.",
  ],
  [
    "수비할 때",
    "악몽이 언제 터질지는 알 수 없습니다. 다음 라운드에 상대가 먼저 공격한다면 방어할 아군까지 무리해서 교환하지 마세요. 피들스틱이 나오면 우울로 약해진 적부터 정리하세요.",
  ],
  [
    "모험 중 선택",
    "3성부터는 유닛 소환 때 적 넥서스에 피해를 주는 능력이 좋습니다. 충격과 공포를 쓴다면 저비용 유닛을 소환하는 능력도 고르세요. 적 넥서스가 피해 1을 막는 전투에선 무해한 허수아비로 직접 공포 선사를 노리세요.",
  ],
];
export const growth = [
  [
    "2성으로 악몽 확보",
    "시작 마나가 늘고 적 덱에 추종자 복사본이 들어갑니다. 모험 중에는 악몽에서 소환되자마자 도움이 되는 추종자를 고르세요.",
  ],
  [
    "3성에서 피해 횟수 늘리기",
    "한 번에 피해를 크게 주는 것보다 여러 번 나눠 주는 편이 유리합니다. 충격과 공포의 공격 효과와 실제 타격을 한 라운드에 함께 노리세요.",
  ],
  [
    "6성으로 전장 장악",
    "풍작을 열면 공포 선사가 적에게 우울을 부여하고 아군을 강화합니다. 적 덱을 줄이는 동안 방어선이 먼저 무너진다면 투자 효과가 큽니다. 피해 횟수를 늘릴 수단도 함께 준비하세요.",
  ],
];
export const builds = [
  {
    id: "scarecrow",
    title: "무해한 허수아비 기본형",
    priority: "general",
    slots: ["R0121", "R0061", "R0028"],
    condition: "별 등급 무관 / 무해한 허수아비 보유",
    tip: "초반 방어를 갖춘 뒤 비용 3 이상인 카드를 사용해 공포 선사를 이어 가세요. 나머지 두 자리는 피들스틱 복사본을 늘리는 용도입니다. 메아리치는 영혼이 없다면 카멜레온의 목걸이를 한 개 더 쓰고 주문 비용을 미리 남겨 두세요.",
    sources: ["dcinsideRuneterra"],
  },
  {
    id: "mill",
    title: "6성 덱 파괴",
    priority: "general",
    slots: ["R0100", "R0094", "R0008"],
    condition: "6성 추천 / 피해 횟수 전략은 3성부터",
    stage: { star: 6, reason: "비용이 낮은 아군 여럿으로 넥서스에 피해를 자주 주려면 충격과 공포를 장착하세요. 이 조합은 3성부터 쓸 수 있습니다." },
    tip: "비용 1인 아군을 여럿 내고 함께 공격하세요. 충격과 공포로 공격할 때, 생성된 아군의 여파로 타격할 때 각각 피해를 노립니다. Z-드라이브 시제품의 다시 받기는 저비용 유닛을 공급하는 능력을 찾는 데 쓰세요.",
    sources: ["dcinsideRuneterra", "runeterraRelicsFiddlesticks"],
  },
  {
    id: "reroll",
    title: "서사급 없이 시작",
    priority: "accessible",
    slots: ["R0048", "R0008", "R0008"],
    condition: "3성 추천 / Z-드라이브 시제품 2개 필요",
    stage: { star: 3, reason: "서사급 유물이 없다면 Z-드라이브 시제품 두 개로 다시 받기 횟수를 늘려 넥서스에 피해를 주는 능력을 찾으세요." },
    tip: "다시 받기로 유닛을 소환하거나 주문을 사용할 때 적 넥서스에 피해를 주는 능력을 찾으세요. 초반에는 방어에 집중하고 피들스틱이 전장에 나온 뒤 마나 보석이 6개 이상일 때 광역 주문으로 역전하세요.",
    sources: ["runeterraRelicsFiddlesticks"],
  },
  {
    id: "zoe",
    title: "메아리치는 영혼 / 무해한 허수아비 / 화학공학 복제기",
    adventures: ["zoe"],
    zoeEvidence: "guides",
    condition: "10성 조이 모험",
    priority: "consensus",
    slots: ["R0061", "R0121", "R0048"],
    sources: [zoeSource(5, 6, 218), zoePost(682887), { title: "RuneterraRelics", url: "https://runeterrarelics.com/champions/fiddlesticks/#build-crowstorm-control" }, { title: "YouTube", url: "https://www.youtube.com/watch?v=2cd7RhUxxHk" }],
    tip: "비용이 3 이상인 카드를 써서 공포 선사를 발동하세요. 피들스틱이 전장에 있고 마나 보석이 6개 이상이면 주문을 복제해 포로를 막으세요. 적 덱이 15장 이하로 줄면 아군이 +2|+2와 압도를 얻으니 공격을 이어 가며 덱 소진을 노리세요.",
  },
] as const satisfies readonly Build[];
export const acquisitionTitle = "보유 유물에 따른 대체 선택";
export const acquisition =
  "Z-드라이브 시제품이 하나뿐이라면 남은 자리에 카멜레온의 목걸이를 넣고, 다시 받기는 첫 능력 선택에 아껴 두세요. 노라의 차원문 가속기가 없다면 무해한 허수아비로 바꾸고 비용 3 이상인 카드를 함께 확보하세요.";

export const powers: readonly PowerPick[] = [
  pickPower(
    "P0109",
    "매 라운드 비용이 1인 포로를 소환해 방어선을 세우고, 충격과 공포를 쓰는 조합에서 공격할 때마다 공포 선사를 안정적으로 노릴 수 있습니다.",
    true,
  ),
  pickPower(
    "P0100",
    "게임 시작 시 선봉대 감시병 둘이 나와 초반 방어 부담을 덜어 주고, 첫 공격에서 상대가 막지 못하는 피해를 남기기 좋습니다.",
  ),
  pickPower(
    "P0104",
    "매 라운드 일회용 단검으로 적 넥서스에 여러 번 피해를 나눠 줄 수 있어 3성 이후 공포 선사를 자주 발동합니다.",
    true,
  ),
  pickPower(
    "P0688",
    "아군이 공격할 때 전투 중인 적과 적 넥서스에 피해를 1씩 입혀 공격 횟수를 그대로 공포 선사로 연결합니다.",
  ),
  pickPower(
    "P0840",
    "유닛이 사망할 때마다 적 넥서스에 피해를 1 입혀 저비용 아군을 교환하거나 적을 정리할 때도 덱 파괴가 멈추지 않습니다.",
  ),
];

export const powersNote =
  "적 넥서스가 피해 1을 막는 전투에서는 단검이나 소량 피해 능력이 크게 약해집니다. 이런 모험에서는 무해한 허수아비와 비용 3 이상인 카드로 직접 공포 선사를 이어 가세요.";
