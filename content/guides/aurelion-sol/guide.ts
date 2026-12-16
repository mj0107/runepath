import { edition } from "../edition";
import wiki from "@/content/sources/wiki/aurelion-sol.json";
import relicGuide from "@/content/sources/runeterra-relics/aurelion-sol.json";
import regional from "@/content/sources/dcinside/680512.json";

export default edition(
  {
    revision: { version: "1.0.0", patch: "7.12", reviewedAt: "2026-12-17" },
    overview: {
      headline: "생성 카드를 먼저 사용하세요",
      intro:
        "값싼 생성 카드로 손에 있는 챔피언 비용을 줄여 아우렐리온 솔을 앞당기세요.",
      win: "레벨 업 조건 / 라운드 종료: 아군 공격력의 합이20 이상이어야 합니다. ",
    },
    tactics: [
      [
        "첫 손패",
        "초반 후보는 우주의 그림꾼 / 산양 / 무한 목도입니다. 선공이면 먼저 낼 유닛을, 후공이면 첫 공격을 막을 수단을 남기세요.",
      ],
      ["모험 중 선택", "지원 챔피언은 생성 카드를 꾸준히 주는 쪽이 좋습니다."],
    ],
    growth: [
      [
        "첫 목표 / 2성 우주의 창조자",
        "시작 마나가 늘면 우주의 그림꾼 등 초반 카드를 더 일찍 쓸 수 있습니다.",
      ],
      [
        "3성 / 별의 광휘 II",
        "강화되는 효과 / 생성된 카드를 사용하면 아군 챔피언의 비용을 어디에 있든 2 감소시킵니다. 챔피언을 사용하면 해당 챔피언이 레벨 업합니다.",
      ],
    ],
    builds: [
      {
        title: "별벼림 건틀릿 / 완성형 마공학 핵",
        condition: "유물 슬롯 3개",
        slots: ["R0082", "R0125", "R0086"],
        tip: "주문을 연달아 쓰면서 할인된 챔피언을 차례로 내세요.",
      },
      {
        title: "별벼림 건틀릿 / 완성형 마공학 핵",
        condition: "유물 슬롯 3개",
        slots: ["R0082", "R0125", "R0130"],
        tip: "시작 마나와 저비용 생성 카드로 첫 대형 챔피언의 소환 시점을 당기세요.",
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
      url: "https://dd.b.pvp.net/7_12_0/set3/ko_kr/data/set3-ko_kr.json",
    },
  },
);
