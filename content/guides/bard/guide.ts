import { edition } from "../edition";
import wiki from "@/content/sources/wiki/bard.json";
import relicGuide from "@/content/sources/runeterra-relics/bard.json";
import regional from "@/content/sources/dcinside/680514.json";

export default edition(
  {
    revision: { version: "1.0.0", patch: "7.12", reviewedAt: "2026-12-17" },
    overview: {
      headline: "손에서 강화한 유닛을 내세요",
      intro: "종을 심고 뽑아 능력치가 오른 아군에게 추가 키워드를 붙이세요.",
      win: "레벨 업 조건 / 전장에 있거나 손에 든 아군의 능력치를 총 20 이상상승시켜야 합니다. ",
    },
    tactics: [
      [
        "첫 손패",
        "초반 후보는 종을 울리는 자 버드 / 밴들 특공대원 / 우주의 결속입니다. 선공이면 먼저 낼 유닛을, 후공이면 첫 공격을 막을 수단을 남기세요.",
      ],
      ["모험 중 선택", "종이 붙을 유닛 한 장은 손에 남겨 두세요."],
    ],
    growth: [
      [
        "첫 목표 / 2성 우주의 존재",
        "시작 마나가 늘면 종을 울리는 자 버드 등 초반 카드를 더 일찍 쓸 수 있습니다.",
      ],
      [
        "3성 / 수호자의 축복 II",
        "강화되는 효과 / 능력치가 강화된 아군을 소환하면 해당 아군에게 무작위 키워드 둘을 부여합니다.",
      ],
    ],
    builds: [
      {
        title: "메아리치는 영혼 / 숨겨진 고서",
        condition: "유물 슬롯 3개",
        slots: ["R0061", "R0113", "R0031"],
        tip: "챔피언 복사본을 늘리고 레벨 업 전에 공격 준비를 마치세요.",
      },
      {
        title: "대장군의 대책 / 대천사의 지팡이",
        condition: "유물 슬롯 3개",
        slots: ["R0020", "R0013", "R0028"],
        tip: "목걸이로 덱의 바드를 늘린 뒤 챔피언 주문으로 종을 더 발동하세요.",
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
      url: "https://dd.b.pvp.net/7_12_0/set6/ko_kr/data/set6-ko_kr.json",
    },
  },
);
