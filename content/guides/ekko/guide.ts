import { edition } from "../edition";
import wiki from "@/content/sources/wiki/ekko.json";
import relicGuide from "@/content/sources/runeterra-relics/ekko.json";
import regional from "@/content/sources/dcinside/680510.json";

export default edition(
  {
    revision: { version: "1.0.0", patch: "7.12", reviewedAt: "2026-12-17" },
    overview: {
      headline: "예언한 유닛을 바로 뽑으세요",
      intro:
        "예언으로 강화할 유닛을 찾고 에코의 타격으로 얻은 주문으로 다시 예언하세요.",
      win: "레벨 업 조건 / 4번 이상 예언해야 합니다.레벨 업하면 내 덱에 시공간 붕괴 3장을 생성합니다.",
    },
    tactics: [
      [
        "첫 손패",
        "초반 후보는 드롭보더 / 추락하는 고양이 / 반복 개선입니다. 선공이면 먼저 낼 유닛을, 후공이면 첫 공격을 막을 수단을 남기세요.",
      ],
      [
        "모험 중 선택",
        "덱 위에 올린 카드를 뽑기 전에 다시 예언하면 순서가 바뀝니다.",
      ],
    ],
    growth: [
      [
        "첫 목표 / 2성 Z 드라이브 공진",
        "시작 마나가 늘면 드롭보더 등 초반 카드를 더 일찍 쓸 수 있습니다.",
      ],
      [
        "3성 / 가능성의 갈래 II",
        "강화되는 효과 / 예언에서 유닛을 발견하면 해당 유닛에게 +2|+2 및 무작위 키워드 하나를 부여합니다.",
      ],
    ],
    builds: [
      {
        title: "이글거리는 광휘 / 메아리치는 영혼",
        condition: "유물 슬롯 3개",
        slots: ["R0123", "R0061", "R0058"],
        tip: "전열을 먼저 늘리고 생성 주문으로 에코를 키우세요.",
      },
      {
        title: "별에게 선택받은 자 / 숨겨진 고서",
        condition: "유물 슬롯 3개",
        slots: ["R0058", "R0113", "R0061"],
        tip: "주문 마나를 확보해 타격한 라운드에 예언을 이어 가세요.",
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
      url: "https://dd.b.pvp.net/7_12_0/set4/ko_kr/data/set4-ko_kr.json",
    },
  },
);
