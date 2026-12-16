import { edition } from "../edition";
import wiki from "@/content/sources/wiki/vex.json";
import relicGuide from "@/content/sources/runeterra-relics/vex.json";
import regional from "@/content/sources/dcinside/652163.json";

export default edition(
  {
    revision: { version: "1.0.0", patch: "7.12", reviewedAt: "2026-12-17" },
    overview: {
      headline: "우울을 여러 적에게 나누세요",
      intro:
        "라운드 시작 전까지 우울을 붙여 두고 가속으로 다음 공격을 약화하세요.",
      win: "레벨 업 조건 / 우울 상태를 5번 이상 부여해야 합니다. ",
    },
    tactics: [
      [
        "첫 손패",
        "초반 후보는 우울 요정 / 기괴한 선물 / 파이 던지기입니다. 선공이면 먼저 낼 유닛을, 후공이면 첫 공격을 막을 수단을 남기세요.",
      ],
      [
        "모험 중 선택",
        "단일 대형 주문보다 여러 적을 동시에 건드리는 주문을 챙기세요.",
      ],
    ],
    growth: [
      [
        "첫 목표 / 2성 심리적 전투",
        "시작 마나가 늘면 우울 요정 등 초반 카드를 더 일찍 쓸 수 있습니다.",
      ],
      [
        "3성 / 커지는 어둠 II",
        "강화되는 효과 / 라운드 시작: 모든 적을 가속합니다.",
      ],
    ],
    builds: [
      {
        title: "사기 주사위 / 대형 화기",
        condition: "유물 슬롯 3개",
        slots: ["R0115", "R0111", "R0109"],
        tip: "다시 받기로 광역 피해 능력을 찾고 벡스가 나올 때까지 시간을 버세요.",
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
      url: "https://dd.b.pvp.net/7_12_0/set9/ko_kr/data/set9-ko_kr.json",
    },
  },
);
