import { zoePost, zoeSource } from "@/content/adventures/zoe-source";
import { edition } from "../edition";
import powerGlossary from "@/content/glossary/powers.generated.json";
import type { PowerPick } from "../types";
import { sources } from "@/content/sources";
import wiki from "@/content/sources/wiki/viktor.json";
import relicGuide from "@/content/sources/runeterra-relics/viktor.json";
import regional from "@/content/sources/dcinside/680510.json";

const glossary = powerGlossary as Record<string, { name: string; effect: string; rarity: string }>;
const pickPower = (id: string, note: string, core = false): PowerPick => {
  const entry = glossary[id];
  return { id, name: entry?.name ?? id, effect: entry?.effect ?? "", rarity: entry?.rarity as PowerPick["rarity"], note, ...(core ? { core: true } : {}) };
};

export default edition(
  {
    revision: { version: "1.1.5", patch: "7.12", reviewedAt: "2026-12-28" },
    overview: {
      headline: "생성된 카드는 증강 아군 뒤에 쓰세요",
      intro:
        "증강 유닛을 여럿 전개하고 비용이 낮은 생성 카드로 아군 능력치를 키우세요.",
      win: "생성된 카드를 7장 이상 사용하면 빅토르가 레벨 업합니다. 레벨 업하면 생성된 카드의 비용이 1 줄어들어 한 라운드에 더 많은 카드를 쏟아낼 수 있습니다.",
    },
    tactics: [
      [
        "첫 손패",
        "탄도 로봇을 우선 남겨 매 라운드 발화를 생성하고 제작소장으로 초반 교전과 주문 마나 회복을 챙기세요. 반복 개선은 아군 추종자의 강화 복사본을 손에 만들어 증강 발동과 레벨 업 조건을 함께 채우기 좋습니다.",
      ],
      [
        "운영 주의점",
        "마공학 핵 업그레이드를 쓰기 전에 이번 라운드에 먼저 낼 증강 유닛이 있는지 확인하세요.",
      ],
    ],
    growth: [
      [
        "2성 기계들의 행진",
        "시작 마나가 1 늘어나고 생성된 유닛을 소환하면 자동으로 증강 효과를 얻습니다. 반복 개선이나 보상으로 얻은 생성 유닛까지 모두 증강을 받아 전장의 아군들이 함께 강해집니다.",
      ],
      [
        "3성 기술적 도약 II",
        "1성의 증강 아군 +1|+1 보너스에 더해 증강이 발동할 때마다 체력도 +0|+1 추가로 오릅니다. 공격력과 체력이 함께 늘어나 전투 교환에서 아군이 오래 살아남습니다.",
      ],
    ],
    builds: [
      {
        adventures: ["zoe"],
        zoeEvidence: "guide",
        zoeTip: "마공학 핵 업그레이드와 챔피언 주문으로 증강 아군을 키운 뒤 배가된 용기로 공격력을 두 배 올리세요. 키워드가 쌓인 아군으로 라운드 종료 전에 포로부터 정리하고 밀어붙이세요.",
        title: "메아리치는 영혼 / 완성형 마공학 핵",
        condition: "6성 추천 / 유물 슬롯 3개",
        stage: { star: 6, reason: "생성한 주문과 유닛을 한 번 더 사용합니다. 완성형 마공학 핵의 업그레이드뿐 아니라 메아리치는 영혼으로 만든 빅토르도 한 번 더 사용합니다." },
        priority: "general",
        additionalSources: [zoeSource(3, 6, 867), zoePost(682887)],
        slots: ["R0061", "R0125", "R0037"],
        tip: "메아리치는 영혼과 완성형 마공학 핵으로 생성 카드를 쏟아내 증강 능력치를 빠르게 키우세요. 공격력이 충분히 쌓이면 용맹의 찬가가 만든 배가된 용기로 두 배로 올려 마무리할 수 있습니다.",
      },
      {
        title: "완성형 마공학 핵 / 화학공학 복제기",
        condition: "4성 추천 / 유물 슬롯 3개",
        stage: { star: 4, reason: "주문을 쓸 때마다 적 넥서스에 피해를 줍니다. 마공학 핵 업그레이드로 약탈을 발동해 장전된 화약으로 비용을 줄이세요." },
        priority: "accessible",
        slots: ["R0125", "R0048", "R0065"],
        tip: "적 넥서스에 먼저 피해를 입혀 장전된 화약의 약탈 비용 감소로 빅토르를 싸게 소환하세요. 마나 보석이 6개 이상 모이면 화학공학 복제기로 완성형 마공학 핵이 만든 마공학 핵 업그레이드를 두 번씩 쓸 수 있습니다.",
      },
    ],
    powers: [
      pickPower("P0084", "생성된 카드의 비용을 줄여 마공학 핵 업그레이드와 반복 개선을 더 많이 돌릴 수 있습니다.", true),
      pickPower("P0074", "매 라운드 첫 카드를 복사해 증강 발동과 레벨 업 조건을 빠르게 채웁니다.", true),
      pickPower("P0090", "증강과 마공학 핵 업그레이드로 쌓은 키워드가 그대로 능력치로 이어집니다."),
      pickPower("P0113", "저비용 주문 위주인 덱에서 한 라운드에 쓸 수 있는 주문 수를 늘려 줍니다."),
      pickPower("P0111", "매 라운드 주문 마나를 회복해 발화와 생성 주문을 꾸준히 굴리기 좋습니다."),
      pickPower("P0104", "매 라운드 일회용 단검을 생성해 공짜로 증강을 발동하고 레벨 업을 앞당깁니다."),
    ],
    powersNote: "손패를 빠르게 채우는 능력은 생성된 카드로 손이 꽉 차 중요 카드를 놓칠 수 있으니 주의하세요.",
    powerRefs: [sources.riotPowers],
  },
  {
    wiki,
    relicGuide,
    regional,
    cardSet: {
      title: "Data Dragon 카드",
      url: "https://dd.b.pvp.net/7_12_0/set3/ko_kr/data/set3-ko_kr.json",
    },
  },
);
