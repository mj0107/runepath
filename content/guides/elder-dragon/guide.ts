import { edition } from "../edition";
import wiki from "@/content/sources/wiki/elder-dragon.json";
import relicGuide from "@/content/sources/runeterra-relics/elder-dragon.json";
import regional from "@/content/sources/dcinside/680514.json";

export default edition(
  {
    revision: { version: "1.0.0", patch: "7.12", reviewedAt: "2026-12-17" },
    overview: {
      headline: "기본 비용이 6인 유닛을 먼저 찾으세요",
      intro:
        "할인된 대형 유닛을 전개하고 용의 은혜를 골라 공격력 합계를 높이세요.",
      win: "레벨 업 조건 / 공격한 아군 공격력의 합이 75 이상이어야 합니다. ",
    },
    tactics: [
      [
        "첫 손패",
        "초반 후보는 푸른 파수꾼 / 홍옥안의 요술사 / 날카로운 시야입니다. 선공이면 먼저 낼 유닛을, 후공이면 첫 공격을 막을 수단을 남기세요.",
      ],
      ["모험 중 선택", "초반을 버틸 값싼 방어 유닛까지 모두 빼지 마세요."],
    ],
    growth: [
      [
        "첫 목표 / 2성 드래곤의 성위",
        "시작 마나가 늘면 푸른 파수꾼 등 초반 카드를 더 일찍 쓸 수 있습니다.",
      ],
      [
        "3성 / 고룡 II",
        "강화되는 효과 / 기본 비용이 6 이상인 아군의 비용이 2 감소합니다.",
      ],
    ],
    builds: [
      {
        title: "별벼림 건틀릿 / 정지 명령",
        condition: "유물 슬롯 3개",
        slots: ["R0082", "R0108", "R0066"],
        tip: "추가 아군으로 시간을 벌고 첫 대형 유닛을 일찍 내세요.",
      },
      {
        title: "사라진 양피지 / 용맹의 찬가",
        condition: "유물 슬롯 3개",
        slots: ["R0015", "R0037", "R0048"],
        tip: "강한 유닛을 남겨 공격력 증가 주문을 복제하세요.",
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
      url: "https://dd.b.pvp.net/7_12_0/set8/ko_kr/data/set8-ko_kr.json",
    },
  },
);
