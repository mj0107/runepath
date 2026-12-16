import { edition } from "../edition";
import wiki from "@/content/sources/wiki/sett.json";
import relicGuide from "@/content/sources/runeterra-relics/sett.json";
import regional from "@/content/sources/dcinside/680509.json";

export default edition(
  {
    revision: { version: "1.0.0", patch: "7.12", reviewedAt: "2026-12-17" },
    overview: {
      headline: "동전으로 마나 소비를 이어 가세요",
      intro:
        "마나를 먼저 소비한 뒤 동전을 써서 아군 전체 강화와 세트의 주문을 노리세요.",
      win: "레벨 업 조건 / 마나를 40 이상 사용해야 합니다. ",
    },
    tactics: [
      [
        "첫 손패",
        "초반 후보는 춤추는 물방울 / 꼼꼼한 회계사 / 선수 교체!입니다. 선공이면 먼저 낼 유닛을, 후공이면 첫 공격을 막을 수단을 남기세요.",
      ],
      ["모험 중 선택", "마나가 가득할 때 동전을 사용하면 회복량이 낭비됩니다."],
    ],
    growth: [
      [
        "첫 목표 / 2성 세트에게 걸어라",
        "시작 마나가 늘면 춤추는 물방울 등 초반 카드를 더 일찍 쓸 수 있습니다.",
      ],
      [
        "3성 / 주먹 꽉 쥐어 II",
        "강화되는 효과 / 라운드마다 처음으로 마나를 6 이상 사용하면 모든 아군에게 +2|+2를 부여합니다. 라운드마다 처음으로 마나를 12 이상 사용하면 결집합니다. ",
      ],
    ],
    builds: [
      {
        title: "별벼림 건틀릿 / 빛나는 구",
        condition: "유물 슬롯 3개",
        slots: ["R0082", "R0026", "R0048"],
        tip: "시작 마나를 늘리고 복제한 동전으로 한 라운드의 소비량을 높이세요.",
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
      url: "https://dd.b.pvp.net/7_12_0/set7/ko_kr/data/set7-ko_kr.json",
    },
  },
);
