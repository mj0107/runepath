import { edition } from "../edition";
import wiki from "@/content/sources/wiki/garen.json";
import relicGuide from "@/content/sources/runeterra-relics/garen.json";
import regional from "@/content/sources/dcinside/652160.json";

export default edition(
  {
    revision: { version: "1.0.0", patch: "7.12", reviewedAt: "2026-12-17" },
    overview: {
      headline: "살아남을 상대부터 타격하세요",
      intro:
        "작은 적을 도전자로 끌어내 타격을 쌓으세요. 가렌이 레벨 업하면 수비 라운드에도 결집으로 공격할 수 있습니다.",
      win: "레벨 업 조건 / 이 유닛이 두 번 타격해야 합니다. ",
    },
    tactics: [
      [
        "첫 손패",
        "초반 후보는 날쌘깃털 추적자 / 빛의 강철단 수호자 / 날카로운 시야입니다. 선공이면 먼저 낼 유닛을, 후공이면 첫 공격을 막을 수단을 남기세요.",
      ],
      [
        "모험 중 선택",
        "보호막을 줄 아군을 먼저 내세요. 상대가 피해 주문을 쓸 마나를 남겼다면 전투 보정 주문을 아끼세요.",
      ],
    ],
    growth: [
      [
        "첫 목표 / 2성 정의",
        "시작 마나가 늘면 날쌘깃털 추적자 등 초반 카드를 더 일찍 쓸 수 있습니다.",
      ],
      [
        "3성 / 데마시아의 힘 II",
        "강화되는 효과 / 아군이 타격하면 해당 아군에게 +2|+2를 부여합니다.",
      ],
    ],
    builds: [
      {
        title: "데마시아의 의지 / 용맹의 찬가",
        condition: "유물 슬롯 3개",
        slots: ["R0184", "R0037", "R0113"],
        tip: "가렌이 타격으로 성장한 뒤 공격력을 두 배로 올려 큰 수비수를 돌파하세요.",
      },
      {
        title: "대천사의 지팡이 / 화학공학 복제기",
        condition: "유물 슬롯 3개",
        slots: ["R0013", "R0048", "R0020"],
        tip: "주문 마나를 남겨 가렌의 챔피언 주문으로 전열 전체를 강화하세요.",
      },
    ],
    acquisition:
      "조합은 RuneterraRelics에서 골랐습니다. 운영과 육성 순서는 룬길잡이의 편집 판단입니다.",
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
