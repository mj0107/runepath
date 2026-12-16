import { edition } from "../edition";
import wiki from "@/content/sources/wiki/diana.json";
import relicGuide from "@/content/sources/runeterra-relics/diana.json";
import regional from "@/content/sources/dcinside/680512.json";

export default edition(
  {
    revision: { version: "1.0.0", patch: "7.12", reviewedAt: "2026-12-17" },
    overview: {
      headline: "저렴한 카드로 어스름을 여세요",
      intro: "다이애나를 두 번째로 내고 도전자로 약한 적을 끌어내세요.",
      win: "레벨 업 조건 / 어스름 효과를 네 번 이상발동시켜야 합니다. ",
    },
    tactics: [
      [
        "첫 손패",
        "초반 후보는 루나리 황혼소환사 / 루나리 그림자사냥꾼 / 정렬된 천상입니다. 선공이면 먼저 낼 유닛을, 후공이면 첫 공격을 막을 수단을 남기세요.",
      ],
      [
        "모험 중 선택",
        "첫 카드부터 어스름 유닛을 내면 선제공격을 강화할 기회를 잃습니다.",
      ],
    ],
    growth: [
      [
        "첫 목표 / 2성 황혼의 제물",
        "시작 마나가 늘면 루나리 황혼소환사 등 초반 카드를 더 일찍 쓸 수 있습니다.",
      ],
      [
        "3성 / 추방자의 검 II",
        '강화되는 효과 / 모든 아군이 "어스름: +2|+0 및 선제공격 효과를 얻습니다. 이미 선제공격 효과를 가지고 있다면 대신 추가 공격 효과를 얻습니다." 효과를 가집니다.',
      ],
    ],
    builds: [
      {
        title: "메아리치는 영혼 / 별에게 선택받은 자",
        condition: "유물 슬롯 3개",
        slots: ["R0061", "R0058", "R0113"],
        tip: "생성 주문으로 어스름을 열고 강화된 다이애나를 보호하세요.",
      },
      {
        title: "대장군의 대책 / 대천사의 지팡이",
        condition: "유물 슬롯 3개",
        slots: ["R0020", "R0013", "R0025"],
        tip: "매 라운드 챔피언 주문을 먼저 쓰고 압도로 초과 피해를 주세요.",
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
