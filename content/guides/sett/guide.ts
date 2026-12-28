import { zoePost, zoeSource } from "@/content/adventures/zoe-source";
import { edition } from "../edition";
import powerGlossary from "@/content/glossary/powers.generated.json";
import type { PowerPick } from "../types";
import { sources } from "@/content/sources";
import wiki from "@/content/sources/wiki/sett.json";
import relicGuide from "@/content/sources/runeterra-relics/sett.json";
import regional from "@/content/sources/dcinside/680509.json";

const glossary = powerGlossary as Record<string, { name: string; effect: string; rarity: string }>;
const pickPower = (id: string, note: string, core = false): PowerPick => {
  const entry = glossary[id];
  return { id, name: entry?.name ?? id, effect: entry?.effect ?? "", rarity: entry?.rarity as PowerPick["rarity"], note, ...(core ? { core: true } : {}) };
};

export default edition(
  {
    revision: { version: "1.1.5", patch: "7.12", reviewedAt: "2026-12-28" },
    overview: {
      headline: "동전으로 마나 소비를 이어 가세요",
      intro:
        "마나를 먼저 쓴 뒤 동전으로 회복해 아군 전체 강화와 세트의 주문을 함께 노리세요.",
      win: "마나를 40 이상 사용하면 세트가 레벨 업합니다. 레벨 업 뒤에는 공격할 때 피해를 입거나 사망하지 않으며 라운드마다 마나를 12 이상 쓰면 대미 장식을 손에 얻습니다.",
    },
    tactics: [
      [
        "첫 손패",
        "꼼꼼한 회계사를 우선 남겨 포착 불가 공격으로 동전을 모으세요. 춤추는 물방울과 선수 교체!를 함께 잡으면 귀환으로 카드를 뽑으면서 동전까지 챙길 수 있습니다.",
      ],
      [
        "운영 주의점",
        "마나가 가득 찬 상태에서 동전을 쓰면 마나 회복량이 그대로 사라집니다. 마나를 충분히 소비한 뒤에 동전을 사용하세요.",
      ],
    ],
    growth: [
      [
        "2성 세트에게 걸어라",
        "시작 마나가 1 늘고 매 라운드 시작마다 손에 동전 1장이 생성됩니다. 동전을 차곡차곡 쌓아 두면 한 라운드에 마나 6이나 12 조건을 채우기가 훨씬 쉬워집니다.",
      ],
      [
        "3성 주먹 꽉 쥐어 II",
        "마나 6 이상 사용 시 모든 아군이 받는 강화가 1성의 +1|+1에서 +2|+2로 오릅니다. 여기에 마나를 12 이상 쓰면 결집까지 발동해 동전을 모은 라운드에 게임을 끝낼 힘이 생깁니다.",
      ],
    ],
    builds: [
      {
        adventures: ["zoe"],
        zoeEvidence: "guides",
        zoeTip: "빛나는 구로 세트의 체력을 8 이상으로 맞춰 별벼림 건틀릿의 시작 마나를 받으세요. 마나 보석 6개부터는 동전을 복제해 한 라운드에 12마나를 쓰고 결집하세요.",
        title: "별벼림 건틀릿 / 빛나는 구",
        condition: "유물 슬롯 3개",
        priority: "consensus",
        additionalSources: [zoeSource(3, 5, 576), zoePost(682887), zoePost(677810), { title: "YouTube", url: "https://www.youtube.com/watch?v=3QtcQ5wFvJw" }, regional],
        slots: ["R0082", "R0026", "R0048"],
        tip: "빛나는 구로 거대함 조건을 채워 별벼림 건틀릿의 시작 마나를 챙기면 초반 전개가 빨라집니다. 마나 보석이 6개 이상 모인 뒤 화학공학 복제기로 동전을 두 번 써서 3성의 12마나 결집을 한 라운드에 터뜨리세요.",
      },
    ],
    powers: [
      pickPower("P0074", "매 턴 처음 사용하는 카드를 복사해 동전과 주력 주문 효율을 두 배로 끌어올립니다.", true),
      pickPower("P0075", "매 라운드 마나 보석을 얻어 마나 6·12 소비 조건과 세트 레벨 업을 크게 앞당깁니다.", true),
      pickPower("P0599", "주문 사용 시 일회용 복사본을 생성해 동전과 주문을 한 라운드에 여러 번 이어 쓸 수 있습니다."),
      pickPower("P0067", "시작 마나 보석이 늘어 초반 전개와 마나 6 조건 달성이 빨라집니다."),
      pickPower("P0111", "매 라운드 주문 마나를 회복해 동전과 함께 마나 6·12 소비를 이어 줍니다.", true),
      pickPower("P0084", "생성된 카드 비용을 1 줄여 동전이나 대미 장식을 부담 없이 사용할 수 있습니다."),
    ],
    tooltipPowers: [
      { id: "P0113", ...powerGlossary.P0113 },
      { id: "P0041", ...powerGlossary.P0041 },
    ],
    powersNote:
      "주문술사나 자연의 마법처럼 주문 비용을 줄이는 능력은 한 라운드에 소모하는 마나도 함께 줄여 마나 6·12 조건 달성이 늦어질 수 있으니 주의하세요.",
    powerRefs: [sources.riotPowers],
  },
  {
    wiki,
    relicGuide,
    regional,
    cardSet: {
      title: "Data Dragon 카드",
      url: "https://dd.b.pvp.net/7_12_0/set7/ko_kr/data/set7-ko_kr.json",
    },
  },
);
