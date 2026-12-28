import { zoePost, zoeSource } from "@/content/adventures/zoe-source";
import { edition } from "../edition";
import powerGlossary from "@/content/glossary/powers.generated.json";
import type { PowerPick } from "../types";
import wiki from "@/content/sources/wiki/ahri.json";
import relicGuide from "@/content/sources/runeterra-relics/ahri.json";
import regional from "@/content/sources/dcinside/680509.json";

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
  pickPower(
    "P0075",
    "매 라운드 마나 보석이 늘어 귀환시킨 아군을 다시 소환할 여유가 커집니다. 공격과 수비 템포를 모두 지키기 쉽습니다.",
  ),
  pickPower(
    "P0074",
    "매 턴 처음 사용하는 아군이나 주문이 복사됩니다. 저비용 유닛 순환과 영혼 누적 속도가 한 번에 빨라집니다.",
  ),
  pickPower(
    "P0090",
    "2성 전생의 속삭임으로 귀환 후에도 키워드가 유지되므로, 키워드를 쌓아 둔 아군이 다시 소환될수록 능력치가 크게 불어납니다.",
  ),
  pickPower(
    "P0067",
    "시작 마나가 1 늘어 1라운드부터 아리와 저비용 유닛을 함께 전개하거나 귀환 주문을 바로 쓰기 수월합니다.",
  ),
  pickPower(
    "P0062",
    "아리를 사용하면 하루살이 복사본이 함께 소환됩니다. 레벨 업 후 공격할 때 자리를 바꾸며 귀환과 타격 횟수를 빠르게 채울 수 있습니다.",
    true,
  ),
  pickPower(
    "P0113",
    "매혹이나 모험 중 얻은 귀환 주문 비용이 줄어 한 라운드에 여러 번 아군을 돌리고 영혼을 쌓기 좋습니다.",
    true,
  ),
  pickPower(
    "P0111",
    "매 라운드 주문 마나가 채워져 귀환 주문을 쓸 마나와 유닛을 다시 소환할 마나를 분리해 쓰기 편해집니다.",
    true,
  ),
];

export const powersNote =
  "하루살이 복사본이나 무작위 소환 능력이 많으면 아리가 자리를 바꿀 공간이나 손패가 막힐 수 있습니다. 귀환시킬 아군을 다시 낼 마나와 전장 칸을 함께 확인하세요.";

const base = edition(
  {
    revision: { version: "1.3.2", patch: "7.12", reviewedAt: "2026-12-28" },
    overview: {
      headline: "아리 오른쪽에 다시 쓸 아군을 두세요",
      intro:
        "귀환한 아군을 다시 소환해 영혼을 쌓고 아리가 자리를 바꿔 가며 공격하도록 배치합니다.",
      win: "유닛 다섯 이상을 귀환시키면 아리가 레벨 업합니다. 레벨 업하면 포착 불가를 얻고 공격 타격할 때마다 오른쪽 아군과 자리를 바꾸며 귀환시킨 아군의 비용을 1 줄여 줍니다.",
    },
    tactics: [
      [
        "첫 손패",
        "귀환할 때마다 카드를 뽑는 춤추는 물방울과 아군이 소환될 때마다 능력치가 증가하는 대련하는 제자를 우선 남기세요. 매혹은 아군을 귀환시키며 적에게 약점 노출을 걸어 주므로 초반 전투를 치르고 귀환 횟수를 채울 때 유용합니다.",
      ],
      [
        "운영 주의점",
        "귀환시킨 아군을 다시 낼 마나가 부족하면 다음 수비 라운드에 막을 유닛이 없어집니다. 공격 전에 다시 소환할 마나를 계산해 두세요.",
      ],
    ],
    growth: [
      [
        "2성 전생의 속삭임",
        "시작 마나가 1 늘고 귀환한 아군의 영구 능력치와 키워드가 유지되며 비용도 1 줄어듭니다. 영혼이 쌓인 저비용 유닛을 0비용으로 다시 꺼내 전장을 유지하기 쉬워집니다.",
      ],
      [
        "3성 영혼의 축복 II",
        "1성에서는 귀환할 때만 영혼이 붙지만 3성에서는 소환할 때도 영혼을 얻습니다. 아군을 꺼내고 귀환시키는 한 번의 순환만으로 영혼이 두 배 속도로 쌓입니다.",
      ],
    ],
    builds: [
      {
        title: "메아리치는 영혼 / 추적자의 검 2개",
        condition: "소환 타격",
        priority: "consensus",
        slots: ["R0061", "R0040", "R0040"],
        communitySources: [
          regional,
          { title: relicGuide.title, url: relicGuide.url + "#build-stalker-control" },
        ],
        tip: "아리를 소환하면 추적자의 검 두 개로 최약인 적을 두 번 타격합니다. 첫 타격으로 적을 처치하면 다음으로 약한 적을 타격합니다. 메아리치는 영혼으로 비용이 줄어든 매혹을 써서 아리를 귀환시킨 뒤 다시 소환하세요.",
      },
      {
        adventures: ["zoe"],
        zoeEvidence: "guide",
        zoeTip: "최종전에는 적 챔피언을 한 명 이하로 줄인 뒤 귀환 타격으로 약탈을 켜세요. 아리를 0마나로 다시 낼 때마다 찾아낸 행운으로 카드를 뽑습니다.",
        title: "메아리치는 영혼 / 찾아낸 행운",
        condition: "6성 추천 / 유물 슬롯 3개",
        stage: { star: 6, reason: "아군이 귀환할 때마다 적 넥서스를 타격하므로 장전된 화약의 약탈 조건을 다시 채우기 쉽습니다." },
        priority: "general",
        additionalSources: [zoeSource(3, 6, 19)],
        slots: ["R0061", "R0062", "R0065"],
        tip: "6성 작별 선물이나 포착 불가 유닛으로 넥서스에 먼저 피해를 주세요. 약탈로 비용이 줄어들면 장전된 화약으로 아리를 0비용에 다시 내며 찾아낸 행운을 반복할 수 있습니다.",
      },
      {
        title: "별에게 선택받은 자 / 용맹의 찬가",
        condition: "유물 슬롯 3개",
        priority: "general",
        slots: ["R0058", "R0037", "R0113"],
        tip: "숨겨진 고서로 회복한 주문 마나로 용맹의 찬가의 배가된 용기를 써서 아리의 공격력을 먼저 키우세요. 별에게 선택받은 자 조건을 채우면 자리를 바꿀 때마다 압도와 재생으로 큰 피해를 줍니다.",
      },
      {
        title: "용맹의 찬가 / 사라진 양피지 / 관리자의 관문 부수기",
        condition: "6성 이전 / 유물 슬롯 3개",
        stage: { star: 6, before: true, reason: "귀환만으로는 넥서스를 타격할 수 없습니다. 관리자의 관문 부수기를 장착하면 아리를 다시 낼 때마다 넥서스를 타격합니다." },
        priority: "accessible",
        slots: ["R0037", "R0015", "R0038"],
        tip: "아리를 소환하면 사라진 양피지로 주문 마나를 채우고 용맹의 찬가로 배가된 용기를 받습니다. 아리의 공격력을 두 배로 키운 뒤 귀환시켜 다시 내세요.",
      },
      {
        title: "메아리치는 영혼 / 찾아낸 행운 / 숨겨진 고서",
        adventures: ["zoe"],
        zoeEvidence: "guide",
        condition: "6성 아리 / 10성 조이 모험",
        priority: "adventure",
        slots: ["R0061", "R0062", "R0113"],
        communitySources: [
          zoePost(680509),
          zoePost(682887)],
        tip: "아리를 내기 전에 주문 마나부터 쓰세요. 아리를 귀환시켰다가 다시 내면 숨겨진 고서로 주문 마나를 채우고 찾아낸 행운으로 비용 1인 카드를 뽑아 무료로 쓸 수 있습니다.",
      },
    ],
  },
  {
    wiki,
    relicGuide,
    regional,
    cardSet: {
      title: "Data Dragon 카드",
      url: "https://dd.b.pvp.net/7_12_0/set5/ko_kr/data/set5-ko_kr.json",
    },
  },
);

const guide = {
  ...base,
  references: {
    ...base.references,
    powers: ["riotPowers"] as const,
  },
  powers,
  powersNote,
};

export default guide;
