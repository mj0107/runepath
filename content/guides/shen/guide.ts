import { zoeSource } from "@/content/adventures/zoe-source";
import { edition } from "../edition";
import powerGlossary from "@/content/glossary/powers.generated.json";
import type { PowerPick } from "../types";
import { sources } from "@/content/sources";
import wiki from "@/content/sources/wiki/shen.json";
import relicGuide from "@/content/sources/runeterra-relics/shen.json";
import regional from "@/content/sources/dcinside/680509.json";

const glossary = powerGlossary as Record<string, { name: string; effect: string; rarity: string }>;
const pickPower = (id: string, note: string, core = false): PowerPick => {
  const entry = glossary[id];
  return { id, name: entry?.name ?? id, effect: entry?.effect ?? "", rarity: entry?.rarity as PowerPick["rarity"], note, ...(core ? { core: true } : {}) };
};

export default edition(
  {
    revision: { version: "1.1.3", patch: "7.12", reviewedAt: "2026-12-27" },
    overview: {
      headline: "보호막을 공격 순서에 맞추세요",
      intro: "쉔 오른쪽에 타격할 아군을 배치하고 보호막이 유지된 상태에서 교전하세요.",
      win: "쉔이 소환된 상태에서 아군이 보호막을 5번 얻으면 레벨 업합니다. 이후 아군이 보호막을 얻을 때마다 이 라운드에 +3|+0을 추가로 받아 공격 화력이 크게 올라갑니다.",
    },
    tactics: [
      [
        "첫 손패",
        "킨코우 제자와 기 수호자를 우선 남기면 초반부터 보호막을 연쇄적으로 띄우며 카드도 뽑을 수 있습니다. 대련하는 제자는 아군 전개에 맞춰 초반 방어나 공격력을 보태기 좋습니다.",
      ],
      [
        "운영 주의점",
        "상대가 낮은 피해 주문이나 스킬로 보호막을 먼저 벗길 수 있습니다. 교전 전에 추가 보호막 주문을 하나 남겨 대응하세요.",
      ],
    ],
    growth: [
      [
        "2성 경계하는 눈",
        "시작 마나가 1 늘어나고 게임 시작 시와 다른 주문을 쓸 때마다 손에 정신적 지원이 없으면 1장을 얻습니다. 방어와 공격 양쪽에서 보호막을 끊기지 않게 공급할 수 있습니다.",
      ],
      [
        "3성 킨코우의 가르침 II",
        "1성의 보호막 획득 시 +1|+0에 더해 지원받는 아군을 영구 강화하는 효과가 추가됩니다. 보호막이 없으면 +0|+2이지만 보호막을 지닌 상태로 지원받으면 +2|+2를 얻어 쉔의 지원 효율이 크게 높아집니다.",
      ],
    ],
    builds: [
      {
        title: "킨코우 전통 / 별벼림 건틀릿",
        condition: "유물 슬롯 3개",
        priority: "general",
        slots: ["R0186", "R0082", "R0026"],
        tip: "빛나는 구와 별벼림 건틀릿으로 시작 마나를 늘려 지원받을 아군과 쉔을 빠르게 전개하세요. 킨코우 전통 덕분에 아군이 보호막을 얻을 때마다 무작위 키워드와 마나 1 회복이 함께 따라옵니다.",
      },
      {
        title: "내면의 야수 / 속임수 덱",
        condition: "유물 슬롯 3개",
        priority: "general",
        slots: ["R0080", "R0116", "R0114"],
        tip: "칠흑의 방패의 주문 방어막으로 핵심 아군을 처치하려는 적 주문을 막아 내세요. 3성 능력과 속임수 덱으로 키운 아군의 공격력을 내면의 야수의 압도로 적 넥서스에 밀어 넣기 좋습니다.",
      },
      {
        title: "킨코우 전통 / 완성형 마공학 핵 / 숨겨진 고서",
        adventures: ["zoe"],
        condition: "10성 조이 모험",
        priority: "adventure",
        slots: ["R0186", "R0125", "R0113"],
        communitySources: [zoeSource(2, 6, 588)],
        tip: "쉔을 내기 전에 주문 마나부터 쓰세요. 숨겨진 고서로 마나를 채운 뒤 포로를 막는 아군에게 보호막을 주면 킨코우 전통으로 마나 1을 돌려받습니다.",
      },
    ],
    powers: [
      pickPower("P0118", "보호막 주문을 아군에게 쓰면 최약인 아군에도 복사돼 보호막 횟수가 두 배로 늘고 쉔 레벨 업도 빨라집니다.", true),
      pickPower("P0112", "매 라운드 결집해 지원과 보호막 보너스를 쉬지 않고 발동시킵니다.", true),
      pickPower("P0115", "아군 소환 시 키워드를 전장 전체로 퍼뜨려 킨코우 전통과 보호막 빌드의 효율을 끌어올립니다.", true),
      pickPower("P0075", "매 라운드 마나 보석을 늘려 쉔을 빠르게 내고 고비용 보호막 주문도 일찍 씁니다."),
      pickPower("P0090", "킨코우 전통이나 환영 선물로 쌓은 키워드를 공격력과 체력으로 바꿉니다."),
      pickPower("P0067", "시작 마나를 늘려 초반부터 안정적으로 아군을 전개하고 보호막을 유지합니다."),
      pickPower("P0111", "매 라운드 회복되는 주문 마나로 정신적 지원과 보호막 주문을 끊기지 않게 사용합니다."),
      pickPower("P0113", "보호막 주문의 비용을 줄여 교전 중 여러 번 대응하기 쉬워집니다."),
      pickPower("P0116", "소환되는 아군마다 키워드를 붙여 나눔의 힘, 진화와 함께 시너지를 냅니다."),
      pickPower("P0071", "키운 아군의 공격력을 적 넥서스로 그대로 밀어 넣습니다."),
      pickPower("P0081", "보호막을 지닌 아군으로 유리한 적을 끌어와 손해 없이 제거합니다."),
    ],
    powersNote: "아군에 자해 피해를 주는 능력이나 일회용 유닛 위주 능력은 보호막이 먼저 벗겨져 시너지가 떨어지므로 피하는 편이 좋습니다.",
    powerRefs: [sources.riotPowers],
  },
  {
    wiki,
    relicGuide,
    regional,
    cardSet: {
      title: "Data Dragon 카드",
      url: "https://dd.b.pvp.net/7_12_0/set1/ko_kr/data/set1-ko_kr.json",
    },
  },
);
