import { edition } from "../edition";
import wiki from "@/content/sources/wiki/jayce.json";
import relicGuide from "@/content/sources/runeterra-relics/jayce.json";
import regional from "@/content/sources/dcinside/680510.json";

export default edition(
  {
    revision: { version: "1.0.0", patch: "7.12", reviewedAt: "2026-12-17" },
    overview: {
      headline: "6마나 주문 뒤에 유닛을 내세요",
      intro:
        "주문 마나를 미리 모아 큰 주문을 사용하고 손에서 할인된 유닛을 전개하세요.",
      win: "레벨 업 조건 / 비용이 6 이상인 주문을2개 사용해야 합니다. 레벨 업하면 손에 가속 관문 1장을 생성합니다.",
    },
    tactics: [
      [
        "첫 손패",
        "초반 후보는 제작소장 / 페로스 재무관 / 조립 라인입니다. 선공이면 먼저 낼 유닛을, 후공이면 첫 공격을 막을 수단을 남기세요.",
      ],
      [
        "모험 중 선택",
        "주문만 모으면 할인받을 카드가 부족합니다. 추종자를 함께 남기세요.",
      ],
    ],
    growth: [
      [
        "첫 목표 / 2성 불안정 상태",
        "시작 마나가 늘면 제작소장 등 초반 카드를 더 일찍 쓸 수 있습니다.",
      ],
      [
        "3성 / 초전하 II",
        "강화되는 효과 / 비용이 6 이상인 주문을 사용하면 손에 든 주문이 아닌 카드의 비용을 1 감소시키고 이 라운드에 모든 아군에게 +1|+0 및 무작위 키워드 하나를 일시 부여합니다.",
      ],
    ],
    builds: [
      {
        title: "제이스의 마법공학 배터리 / 화학공학 복제기",
        condition: "유물 슬롯 3개",
        slots: ["R0105", "R0048", "R0161"],
        tip: "배터리로 큰 주문을 준비하고 복제할 대상이 남는지 확인하세요.",
      },
      {
        title: "화학공학 복제기 / 대천사의 지팡이",
        condition: "유물 슬롯 3개",
        slots: ["R0048", "R0013", "R0020"],
        tip: "주문 마나를 회복해 챔피언 주문을 반복하며 전장을 정리하세요.",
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
      url: "https://dd.b.pvp.net/7_12_0/set5/ko_kr/data/set5-ko_kr.json",
    },
  },
);
