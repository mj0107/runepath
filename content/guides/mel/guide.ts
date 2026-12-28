import { zoePost, zoeSource } from "@/content/adventures/zoe-source";
import { edition } from "../edition";
import powerGlossary from "@/content/glossary/powers.generated.json";
import type { PowerPick } from "../types";
import { sources } from "@/content/sources";
import wiki from "@/content/sources/wiki/mel.json";
import relicGuide from "@/content/sources/runeterra-relics/mel.json";
import regional from "@/content/sources/dcinside/680508.json";

const glossary = powerGlossary as Record<string, { name: string; effect: string; rarity: string }>;
const pickPower = (id: string, note: string, core = false): PowerPick => {
  const entry = glossary[id];
  return { id, name: entry?.name ?? id, effect: entry?.effect ?? "", rarity: entry?.rarity as PowerPick["rarity"], note, ...(core ? { core: true } : {}) };
};

export default edition(
  {
    revision: { version: "1.1.7", patch: "7.12", reviewedAt: "2026-12-28" },
    overview: {
      headline: "체력이 낮은 적을 주문으로 마무리하세요",
      intro:
        "교전으로 적의 체력을 깎은 뒤 주문 처치로 다른 적과 적 넥서스까지 연쇄 타격하는 챔피언입니다.",
      win: "서로 다른 주문 3개를 각각 두 번씩 사용하면 멜이 레벨 업합니다. 이후 소환하거나 아군이 공격할 때마다 손에 빛의 세례가 2장씩 생겨 피해 주문을 훨씬 넉넉하게 굴릴 수 있습니다.",
    },
    tactics: [
      [
        "첫 손패",
        "주문 마나를 채워 주는 1비용 레스트와 초반 교전을 맡을 2비용 발명 신동을 우선 남기세요. 3비용 집중 주문 울부짖는 돌풍은 다른 카드를 먼저 낸 라운드에 쓰면 피해가 커져 적 핵심 유닛을 끊기 좋습니다.",
      ],
      [
        "모험 중 선택",
        "모험 중에는 여러 적을 한꺼번에 약화할 수 있는 저비용 피해 주문이나 같은 주문을 복사해 주는 보상을 챙기세요. 멜의 레벨 업 조건과 2성 피해 증가 효과를 함께 살리기 좋습니다.",
      ],
    ],
    growth: [
      [
        "2성 힘과 전략",
        "시작 마나가 1 늘어 1라운드부터 발명 신동을 내거나 레스트와 주문 마나를 함께 준비할 수 있습니다. 피해 주문을 쓸 때마다 다른 복사본의 피해량이 영구히 1씩 올라 빛의 세례 같은 반복 주문이 갈수록 강해집니다.",
      ],
      [
        "3성 진보를 위한 희생 II",
        "주문으로 유닛을 처치할 때 모든 적과 적 넥서스에 들어가는 연쇄 피해가 1에서 2로 늘어납니다. 체력이 낮은 적 하나만 끊어도 옆의 유닛이 연달아 쓰러지며 전장이 한 번에 정리됩니다.",
      ],
    ],
    builds: [
      {
        title: "메아리치는 영혼 / 드레드웨이 추격포",
        condition: "6성 추천 / 유물 슬롯 3개",
        stage: { star: 6, reason: "한 라운드에 주문마다 한 번씩 일회용 복사본을 받습니다. 드레드웨이 추격포가 주는 경고 사격은 복사본도 마나 없이 쓸 수 있습니다." },
        priority: "general",
        slots: ["R0061", "R0021", "R0021"],
        tip: "드레드웨이 추격포로 얻는 경고 사격은 넥서스 압박과 2성 피해량 누적에 활용하세요. 적 유닛을 마무리해 3성 광역 피해를 터뜨릴 주문은 따로 남겨 두는 편이 좋습니다.",
      },
      {
        title: "화학공학 복제기 / 사라진 양피지",
        condition: "유물 슬롯 3개",
        priority: "accessible",
        slots: ["R0048", "R0015", "R0020"],
        tip: "사라진 양피지로 주문 마나를 채운 뒤 마나 보석이 6개에 닿으면 화학공학 복제기로 주문을 두 번씩 사용하세요. 첫 주문에 적이 바로 쓰러지면 두 번째 복제 주문이 대상을 잃을 수 있으니 체력이 넉넉한 적을 고르세요.",
      },
      {
        title: "메아리치는 영혼 / 숨겨진 고서 / 이글거리는 광휘",
        adventures: ["zoe"],
        condition: "10성 조이 모험",
        priority: "adventure",
        slots: ["R0061", "R0113", "R0123"],
        communitySources: [zoeSource(3, 6, 449)],
        tip: "지원 챔피언을 포함해 챔피언을 내거나 레벨 업하면 숨겨진 고서가 주문 마나를 채워 줍니다. 뽑기 주문을 이어 쓰고 라운드 종료 전에 빛의 세례로 포로를 마무리해 연쇄 피해를 터뜨리세요.",
      },
      {
        title: "대형 화기 / 이글거리는 광휘 / 대천사의 지팡이",
        adventures: ["zoe"],
        zoeEvidence: "guide",
        condition: "10성 조이 모험",
        priority: "adventure",
        slots: ["R0111", "R0123", "R0013"],
        communitySources: [zoePost(680508), zoePost(682887)],
        tip: "대천사의 지팡이로 매 라운드 주문 마나를 채우세요. 대형 화기가 더하는 피해 1까지 계산해 체력이 낮은 포로를 저렴한 주문으로 처치하세요.",
      },
    ],
    powers: [
      pickPower("P0444", "멜이 전장에 있을 때 빛의 세례로 적을 처치하면 남는 피해까지 적 넥서스에 줄 수 있습니다."),
      pickPower("P0074", "그 턴의 첫 카드로 주문을 쓰면 같은 주문을 두 번 써야 하는 멜의 레벨 업 조건을 채우기 좋습니다.", true),
      pickPower("P0113", "주문 비용이 1 줄어 빛의 세례 같은 반복 주문을 한 라운드에 여러 장 굴리기 좋습니다.", true),
      pickPower("P0111", "라운드마다 주문 마나를 회복해 초반부터 주문 처치와 연쇄 피해를 안정적으로 노릴 수 있습니다.", true),
      pickPower("P0114", "울부짖는 돌풍 같은 집중 주문을 두 번 사용해 적 핵심 유닛을 끊기 좋습니다."),
      pickPower("P0059", "주문을 많이 사용하는 멜의 운영과 맞물려 적 넥서스 압박을 크게 높입니다."),
      pickPower("P0104", "매 라운드 일회용 단검으로 체력이 낮은 적을 마무리해 3성 연쇄 피해를 터뜨리기 좋습니다."),
    ],
    powersNote: "첫 주문에 적이 바로 쓰러지면 복사된 주문이 대상을 잃을 수 있으니 체력이 넉넉한 적을 우선 노리세요.",
    powerRefs: [sources.riotPowers],
  },
  {
    wiki,
    relicGuide,
    regional,
    cardSet: {
      title: "Data Dragon 카드",
      url: "https://dd.b.pvp.net/7_12_0/tpoc/ko_kr/data/tpoc-ko_kr.json",
    },
  },
);
