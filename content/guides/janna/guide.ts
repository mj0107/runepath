import { edition } from "../edition";
import wiki from "@/content/sources/wiki/janna.json";
import relicGuide from "@/content/sources/runeterra-relics/janna.json";
import regional from "@/content/sources/dcinside/680510.json";

export default edition(
  {
    revision: { version: "1.0.0", patch: "7.12", reviewedAt: "2026-12-17" },
    overview: {
      headline: "할인된 카드를 쓰고 다음 장을 뽑으세요",
      intro: "덱 위 카드의 비용이 줄어든 뒤 뽑기를 사용해 할인을 이어 가세요.",
      win: "레벨 업 조건 / 소환된 상태에서 비용이 감소된 카드를 8장 사용해야 합니다. ",
    },
    tactics: [
      [
        "첫 손패",
        "초반 후보는 제작소장 / 탄도 로봇 / 울부짖는 돌풍입니다. 선공이면 먼저 낼 유닛을, 후공이면 첫 공격을 막을 수단을 남기세요.",
      ],
      [
        "모험 중 선택",
        "할인 카드 없이 뽑기만 하면 손패가 무거워질 수 있습니다.",
      ],
    ],
    growth: [
      [
        "첫 목표 / 2성 폭풍의 눈",
        "시작 마나가 늘면 제작소장 등 초반 카드를 더 일찍 쓸 수 있습니다.",
      ],
      [
        "3성 / 상승 기류 II",
        "강화되는 효과 / 비용이 감소된 카드를 사용하면 내 덱의 맨 위에 있는 카드 2장의 비용을 1 감소시킵니다.",
      ],
    ],
    builds: [
      {
        title: "메아리치는 영혼 / 이글거리는 광휘",
        condition: "유물 슬롯 3개",
        slots: ["R0061", "R0123", "R0182"],
        tip: "저렴한 카드를 연달아 내 전열 전체를 강화하세요.",
      },
      {
        title: "수호자의 서약 / 별 보석",
        condition: "유물 슬롯 3개",
        slots: ["R0064", "R0043", "R0043"],
        tip: "잔나가 나온 뒤 할인된 챔피언을 사용해 다음 카드까지 할인하세요.",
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
