import { edition } from "../edition";
import wiki from "@/content/sources/wiki/leona.json";
import relicGuide from "@/content/sources/runeterra-relics/leona.json";
import regional from "@/content/sources/dcinside/680512.json";

export default edition(
  {
    revision: { version: "1.0.0", patch: "7.12", reviewedAt: "2026-12-17" },
    overview: {
      headline: "해오름으로 방어선을 먼저 여세요",
      intro:
        "레오나가 있을 때 해오름을 발동해 강한 적을 기절시키고 공격하세요.",
      win: "레벨 업 조건 / 해오름 효과를 다섯 번 이상 발동시켜야 합니다. ",
    },
    tactics: [
      [
        "첫 손패",
        "초반 후보는 솔라리 병사 / 솔라리 방패지기 / 천공의 검입니다. 선공이면 먼저 낼 유닛을, 후공이면 첫 공격을 막을 수단을 남기세요.",
      ],
      ["모험 중 선택", "첫 카드로 값싼 주문을 쓰면 해오름을 놓칠 수 있습니다."],
    ],
    growth: [
      [
        "첫 목표 / 2성 독실함의 보상",
        "시작 마나가 늘면 솔라리 병사 등 초반 카드를 더 일찍 쓸 수 있습니다.",
      ],
      [
        "3성 / 태양의 힘 II",
        '강화되는 효과 / 모든 아군이 "해오름 또는 다른 카드의 해오름 효과 발동: +1|+1을 얻습니다." 효과를 가집니다.',
      ],
    ],
    builds: [
      {
        title: "별벼림 건틀릿 / 빛나는 구",
        condition: "유물 슬롯 3개",
        slots: ["R0082", "R0026", "R0062"],
        tip: "시작 마나로 레오나를 앞당겨 해오름 횟수를 확보하세요.",
      },
      {
        title: "메아리치는 영혼 / 찾아낸 행운",
        condition: "유물 슬롯 3개",
        slots: ["R0061", "R0062", "R0125"],
        tip: "추가 키워드를 얻을 시간을 벌면서 해오름으로 전열을 키우세요.",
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
