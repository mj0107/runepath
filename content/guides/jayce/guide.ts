import { zoePost, zoeSource } from "@/content/adventures/zoe-source";
import { edition } from "../edition";
import powerGlossary from "@/content/glossary/powers.generated.json";
import type { PowerPick } from "../types";
import { sources } from "@/content/sources";
import wiki from "@/content/sources/wiki/jayce.json";
import relicGuide from "@/content/sources/runeterra-relics/jayce.json";
import regional from "@/content/sources/dcinside/680510.json";

const glossary = powerGlossary as Record<string, { name: string; effect: string; rarity: string }>;
const pickPower = (id: string, note: string, core = false): PowerPick => {
  const entry = glossary[id];
  return { id, name: entry?.name ?? id, effect: entry?.effect ?? "", rarity: entry?.rarity as PowerPick["rarity"], note, ...(core ? { core: true } : {}) };
};

export default edition(
  {
    revision: { version: "1.1.6", patch: "7.12", reviewedAt: "2026-12-28" },
    overview: {
      headline: "6마나 주문 뒤에 유닛을 내세요",
      intro:
        "주문 마나를 미리 모아 큰 주문을 사용하고 손에서 비용이 줄어든 유닛을 전개하세요.",
      win: "비용이 6 이상인 주문을 2개 사용하면 제이스가 레벨 업하며 손에 가속 관문 1장을 생성합니다. 레벨 업 뒤에는 매 라운드 첫 6비용 이상 주문을 한 번 더 사용해 주문 효율이 두 배가 됩니다.",
    },
    tactics: [
      [
        "첫 손패",
        "타격으로 주문 마나를 모으는 1비용 제작소장과 비용이 6 이상인 주문을 시현해 주는 2비용 페로스 재무관을 우선 남기세요. 6비용 집중 주문 조립 라인도 한 장 남겨 두면 마나가 모이자마자 제작소 일꾼 둘을 세우며 제이스 조건을 채울 수 있습니다.",
      ],
      [
        "운영 주의점",
        "주문만 모으면 비용을 줄일 카드가 부족합니다. 추종자를 함께 남기세요.",
      ],
    ],
    growth: [
      [
        "2성 불안정 상태",
        "시작 마나가 1 늘어 4비용 제이스와 6비용 주문을 쓰는 시점이 앞당겨집니다. 손에 없으면 라운드 시작마다 마법공학 이상 현상이 들어와 6비용 이상 주문이 끊기지 않고 안정적으로 이어집니다.",
      ],
      [
        "3성 초전하 II",
        "6비용 이상 주문을 쓸 때 손의 비주문 카드 비용을 1 줄여 주는 효과에 더해 그 라운드 동안 모든 아군에게 +1|+0과 무작위 키워드 하나를 일시 부여합니다. 주문을 복제해 쓰면 아군 전체 공격력과 키워드가 함께 쌓여 전장 압박력이 크게 올라갑니다.",
      ],
    ],
    builds: [
      {
        title: "제이스의 마법공학 배터리 / 화학공학 복제기",
        condition: "유물 슬롯 3개",
        priority: "consensus",
        additionalSources: [regional, zoePost(682887), zoeSource(1, 6, 290)],
        adventures: ["zoe"],
        zoeEvidence: "guide",
        zoeTip: "매 라운드 첫 6비용 이상 주문으로 포로를 정리하고 돌려받은 마나로 아군을 내세요. 제이스가 전장에 있고 마나 보석이 6개 이상이면 화학공학 복제기로 주문을 한 번 더 쓸 수 있습니다.",
        slots: ["R0105", "R0048", "R0161"],
        tip: "재생하는 힘은 매 라운드 처음 쓰는 비용 6 이상 주문의 마나를 돌려줍니다. 제이스가 전장에서 레벨 업하면 제이스의 마법공학 배터리로 마나를 6 회복합니다. 제이스가 전장에 있고 마나 보석이 6개 이상이면 화학공학 복제기가 주문을 한 번 더 사용합니다.",
      },
      {
        title: "화학공학 복제기 / 대천사의 지팡이",
        condition: "유물 슬롯 3개",
        priority: "accessible",
        slots: ["R0048", "R0013", "R0020"],
        tip: "대천사의 지팡이로 회복한 주문 마나를 대장군의 대책 챔피언 주문에 계속 투자하세요. 마나 보석 6개 이후에는 화학공학 복제기까지 겹쳐 주문을 연달아 복제하며 전장을 정리할 수 있습니다.",
      },
      {
        title: "제이스의 마법공학 배터리 / 사기 주사위 / 화학공학 복제기",
        adventures: ["zoe"],
        zoeEvidence: "guideVideo",
        condition: "10성 조이 모험",
        priority: "adventure",
        slots: ["R0105", "R0115", "R0048"],
        communitySources: [zoeSource(3, 6, 289), { title: "RuneterraRelics", url: "https://runeterrarelics.com/champions/jayce/#build-zoe-challenger" }, { title: "YouTube", url: "https://www.youtube.com/watch?v=pj8VK7hbLiE" }],
        tip: "사기 주사위로 마나 능력을 찾으세요. 제이스가 전장에서 레벨 업하면 마나를 6 회복합니다. 제이스가 전장에 있고 마나 보석이 6개 이상이면 화학공학 복제기로 광역 주문을 한 번 더 써서 포로를 정리하세요.",
      },
    ],
    powers: [
      pickPower("P0074", "매 턴 첫 카드를 복사해 6비용 이상 주문의 효율과 제이스 레벨 업 속도를 두 배로 끌어올립니다.", true),
      pickPower("P0075", "라운드마다 마나 보석이 늘어 6비용 이상 주문과 제이스 전개를 앞당깁니다.", true),
      pickPower("P0111", "매 라운드 주문 마나를 회복해 6비용 이상 주문을 끊김 없이 사용할 수 있습니다.", true),
      pickPower("P0067", "시작 마나 보석 추가로 첫 6비용 이상 주문 사용 시점을 앞당깁니다."),
      pickPower("P0024", "라운드 첫 주문 비용만큼 마나를 회복해 6비용 주문 뒤 바로 유닛을 전개하기 좋습니다."),
      pickPower("P0026", "라운드 첫 주문 사용 시 주문 마나를 회복해 다음 6비용 이상 주문을 준비할 수 있습니다."),
      pickPower("P0599", "사용한 주문의 일회용 복사본을 생성해 6비용 이상 주문을 반복 활용하기 좋습니다."),
    ],
    tooltipPowers: [
      { id: "P0113", ...powerGlossary.P0113 },
      { id: "P0234", ...powerGlossary.P0234 },
    ],
    powersNote: "주문술사나 헬리아의 잔재처럼 주문 비용을 1 줄이는 능력은 6비용 주문을 5비용으로 만들어 제이스의 레벨 업과 6비용 이상 주문 시너지가 발동하지 않으므로 피하세요.",
    powerRefs: [sources.riotPowers],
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
