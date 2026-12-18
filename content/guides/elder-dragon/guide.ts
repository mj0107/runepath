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
      win: "레벨 업 조건 / 공격한 아군 공격력의 합이 75 이상이어야 합니다.",
    },
    tactics: [
      [
        "첫 손패",
        "초반 후보는 푸른 파수꾼 / 홍옥안의 요술사 / 날카로운 시야입니다. 선공이면 먼저 낼 유닛을, 후공이면 첫 공격을 막을 수단을 남기세요.",
      ],
      ["모험 중 선택", "초반을 버틸 수 있는 저비용 방어 유닛까지 전부 빼지는 마세요."],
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
        tip: "별벼림 건틀릿의 시작 마나로 6코스트 이상 대형 유닛을 일찍 내고, 차원문 친구들로 추가 아군을 전개하세요.",
      },
      {
        title: "사라진 양피지 / 용맹의 찬가",
        condition: "유물 슬롯 3개",
        slots: ["R0015", "R0037", "R0048"],
        tip: "마나 보석이 6개 이상 모이면 화학공학 복제기로 배가된 용기를 두 번 써서 공격력을 폭발적으로 늘리세요.",
      },
    ],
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
