import { zoePost, zoeSource } from "@/content/adventures/zoe-source";
import { edition } from "../edition";
import powerGlossary from "@/content/glossary/powers.generated.json";
import type { PowerPick } from "../types";
import { sources } from "@/content/sources";
import wiki from "@/content/sources/wiki/jhin.json";
import relicGuide from "@/content/sources/runeterra-relics/jhin.json";
import regional from "@/content/sources/dcinside/680514.json";

const glossary = powerGlossary as Record<string, { name: string; effect: string; rarity: string }>;
const pickPower = (id: string, note: string, core = false): PowerPick => {
  const entry = glossary[id];
  return { id, name: entry?.name ?? id, effect: entry?.effect ?? "", rarity: entry?.rarity as PowerPick["rarity"], note, ...(core ? { core: true } : {}) };
};

export default edition(
  {
    revision: { version: "1.1.6", patch: "7.12", reviewedAt: "2026-12-28" },
    overview: {
      headline: "네 번째 주문과 스킬을 공격 전에 맞추세요",
      intro:
        "신속 주문과 스킬을 번갈아 써서 위험한 방어 유닛을 기절시키고 진으로 공격하세요.",
      win: "신속 주문이나 집중 주문, 스킬을 12번 이상 사용하면 진이 레벨 업합니다. 레벨 업 뒤에는 선제공격을 얻고 공격할 때 기절한 모든 적과 적 넥서스에 피해를 4씩 입혀 마무리가 빨라집니다.",
    },
    tactics: [
      [
        "첫 손패",
        "아군 공격마다 스킬을 발동하는 1비용 명사수 해적과 공격 시 적 넥서스에 피해를 2 주는 2비용 파괴단 신참을 우선 남기세요. 남은 마나에 맞춰 적 유닛을 정리할 수 있는 집중 주문 발열 광선도 한 장 챙겨 두면 초반 방어에 든든합니다.",
      ],
      [
        "운영 주의점",
        "즉발 주문은 신속 주문이나 집중 주문과 달라 횟수에 포함되지 않으니 구분해서 쓰세요.",
      ],
    ],
    growth: [
      [
        "2성 무대 준비",
        "시작 마나가 1 늘어 1라운드부터 명사수 해적과 파괴단 신참 같은 스킬 유닛을 넉넉하게 전개할 수 있습니다. 아군이 스킬을 쓸 때마다 해당 아군에게 +1|+1이 붙어 진과 초반 유닛이 전투하면서 스스로 강해집니다.",
      ],
      [
        "3성 죽음의 미학 II",
        "신속 주문, 집중 주문, 스킬을 4번 쓸 때마다 받는 강제 관람의 비용이 0으로 바뀝니다. 마나 부담 없이 기절 주문을 연달아 던지고 그 주문 자체가 다음 4회 조건까지 채워 주어 연쇄 기절이 훨씬 쉬워집니다.",
      ],
    ],
    builds: [
      {
        title: "운명의 덱 / 역조 포대",
        condition: "6성 추천 / 유물 슬롯 3개",
        stage: { star: 6, reason: "기절한 적이 받는 피해가 네 배가 됩니다. 정지 명령으로 자유 공격을 시작하기 전에 역조 포대가 발동하도록 순서를 맞추세요." },
        priority: "general",
        slots: ["R0134", "R0034", "R0108"],
        tip: "적 넥서스에 먼저 피해를 입혀 약탈을 켠 뒤 진을 소환하면 역조 포대의 포탄 세례가 연달아 발동합니다. 한 번에 3성 조건과 레벨 업 횟수를 크게 쌓고 운명의 덱과 정지 명령으로 화력을 이어 가세요.",
      },
      {
        title: "화학공학 복제기 / 얼음 무덤",
        condition: "유물 슬롯 3개",
        priority: "general",
        slots: ["R0048", "R0109", "R0007"],
        tip: "얼음 무덤으로 진을 안전하게 소환하고 쓰러져도 수호 천사로 전장에 복귀할 여유를 챙기세요. 마나 보석 6개 이후에는 화학공학 복제기로 강제 관람과 피해 주문을 두 번씩 써서 적 공격을 끊으면 됩니다.",
      },
      {
        title: "관리자의 관문 부수기 / 역조 포대 / 역조 포대",
        adventures: ["zoe"],
        zoeEvidence: "guide",
        condition: "10성 조이 모험",
        priority: "adventure",
        slots: ["R0038", "R0034", "R0034"],
        communitySources: [zoePost(677810), zoeSource(6, 3, 301, 309)],
        tip: "관리자의 관문 부수기를 역조 포대 두 개보다 먼저 장착하세요. 최종전에는 적 챔피언을 한 명 이하로 줄이고 진을 내야 넥서스 타격으로 약탈을 발동할 수 있습니다.",
      },
    ],
    powers: [
      pickPower("P0444", "레벨 업한 진이 공격하면 기절한 적과 적 넥서스에 각각 피해를 8씩 줍니다."),
      pickPower(
        "P0846",
        "아군 스킬이 한 번 더 발동해 강제 관람과 진 레벨 업 조건을 순식간에 채웁니다.",
        true,
      ),
      pickPower(
        "P0705",
        "주문과 스킬 피해가 늘고 기절한 적이 4배 피해를 받아 연쇄 기절 뒤 마무리가 훨씬 빨라집니다.",
        true,
      ),
      pickPower(
        "P0599",
        "신속 주문과 집중 주문을 한 번 더 쓸 수 있어 3성 조건과 기절 연계를 매 라운드 이어 가기 좋습니다.",
      ),
      pickPower(
        "P0001",
        "진의 스킬과 피해 주문에 추가 피해가 붙어 초반 적 정리와 넥서스 압박이 한결 수월해집니다.",
      ),
      pickPower(
        "P0180",
        "주문을 쓸 때마다 주문 마나를 회복해 저비용 주문을 연달아 돌리며 강제 관람을 자주 뽑습니다.",
      ),
      pickPower(
        "P0104",
        "매 라운드 손에 들어오는 일회용 단검이 신속 주문으로 횟수를 채우고 약탈 조건까지 열어 줍니다.",
      ),
    ],
    powersNote:
      "즉발 주문 위주 능력은 진의 레벨 업과 3성 조건 횟수에 포함되지 않으니 신속 주문·집중 주문이나 스킬을 늘려 주는 능력을 우선 고르세요.",
    powerRefs: [sources.riotPowers],
  },
  {
    wiki,
    relicGuide,
    regional,
    cardSet: {
      title: "Data Dragon 카드",
      url: "https://dd.b.pvp.net/7_12_0/set6/ko_kr/data/set6-ko_kr.json",
    },
  },
);
