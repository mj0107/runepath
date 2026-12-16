import { edition } from "../edition";
import wiki from "@/content/sources/wiki/lux.json";
import relicGuide from "@/content/sources/runeterra-relics/lux.json";
import regional from "@/content/sources/dcinside/652160.json";

export default edition(
  {
    revision: { version: "1.0.0", patch: "7.12", reviewedAt: "2026-12-17" },
    overview: {
      headline: "주문 마나를 결집으로 바꾸세요",
      intro:
        "주문에 쓴 마나가 6에 가까워지면 먼저 공격해 결집할 여지를 남기세요.",
      win: "레벨 업 조건 / 소환된 상태에서 주문에 6마나 이상 사용해야 합니다. 레벨 업하면 손에 최후의 섬광 1장을 생성합니다.",
    },
    tactics: [
      [
        "첫 손패",
        "초반 후보는 마력척결단 관리 위원 / 빛의 강철단 수호자 / 계승입니다. 선공이면 먼저 낼 유닛을, 후공이면 첫 공격을 막을 수단을 남기세요.",
      ],
      [
        "모험 중 선택",
        "첫 주문의 마나 회복을 활용하려면 비싼 주문을 쓰기 전에 유닛을 전개하세요.",
      ],
    ],
    growth: [
      [
        "첫 목표 / 2성 한계 돌파",
        "시작 마나가 늘면 마력척결단 관리 위원 등 초반 카드를 더 일찍 쓸 수 있습니다.",
      ],
      [
        "3성 / 길 밝히기 II",
        "강화되는 효과 / 라운드마다 처음으로 주문 카드에 마나를 사용하면 카드의 비용만큼 마나를 회복합니다.",
      ],
    ],
    builds: [
      {
        title: "럭스의 찬란히 빛나는 지휘봉 / 화학공학 복제기",
        condition: "유물 슬롯 3개",
        slots: ["R0098", "R0048", "R0113"],
        tip: "시작 주문 마나를 활용해 첫 결집을 앞당기세요.",
      },
      {
        title: "화학공학 복제기 / 대천사의 지팡이",
        condition: "유물 슬롯 3개",
        slots: ["R0048", "R0013", "R0046"],
        tip: "마나 보석이 6개일 때 광역 주문을 복제하고 살아남은 아군으로 공격하세요.",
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
