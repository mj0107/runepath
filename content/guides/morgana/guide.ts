import { edition } from "../edition";
import wiki from "@/content/sources/wiki/morgana.json";
import relicGuide from "@/content/sources/runeterra-relics/morgana.json";
import regional from "@/content/sources/dcinside/680512.json";

export default edition(
  {
    revision: { version: "1.0.0", patch: "7.12", reviewedAt: "2026-12-17" },
    overview: {
      headline: "위협적인 적에게 족쇄를 겹치세요",
      intro:
        "같은 적을 반복 지정해 저주를 풀기 어렵게 만들고 모르가나의 생명력 흡수로 회복하세요.",
      win: "레벨 업 조건 / 유닛을 열 번 이상 대상으로 지정해야 합니다. ",
    },
    tactics: [
      [
        "첫 손패",
        "초반 후보는 솔라리 병사 / 놀란 쿵쿵이 / 쉿입니다. 선공이면 먼저 낼 유닛을, 후공이면 첫 공격을 막을 수단을 남기세요.",
      ],
      [
        "모험 중 선택",
        "약한 적까지 모두 묶기보다 다음 공격에서 가장 위험한 적을 고르세요.",
      ],
    ],
    growth: [
      [
        "첫 목표 / 2성 짓누르는 죄책감",
        "시작 마나가 늘면 솔라리 병사 등 초반 카드를 더 일찍 쓸 수 있습니다.",
      ],
      [
        "3성 / 묶인 날개 II",
        "강화되는 효과 / 적 저주의 비용을 어디에 있든 1 증가시킵니다.적을 대상으로 지정하면 해당 적에게 족쇄 저주를 겁니다.",
      ],
    ],
    builds: [
      {
        title: "메아리치는 영혼 / 화학공학 복제기",
        condition: "유물 슬롯 3개",
        slots: ["R0061", "R0048", "R0020"],
        tip: "챔피언 주문을 복제해 적이 풀어야 할 저주 비용을 늘리세요.",
      },
      {
        title: "대천사의 지팡이 / 대장군의 대책",
        condition: "유물 슬롯 3개",
        slots: ["R0013", "R0020", "R0090"],
        tip: "매 라운드 회복한 주문 마나로 새 공격수에게 족쇄를 거세요.",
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
