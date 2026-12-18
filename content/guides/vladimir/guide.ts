import { edition } from "../edition";
import wiki from "@/content/sources/wiki/vladimir.json";
import relicGuide from "@/content/sources/runeterra-relics/vladimir.json";

export default edition(
  {
    revision: { version: "1.0.0", patch: "7.12", reviewedAt: "2026-12-17" },
    overview: {
      headline: "피해를 견딜 아군을 남기세요",
      intro:
        "피해를 받고도 살아남는 아군을 늘리고 블라디미르 오른쪽에 놓아 넥서스를 압박하세요.",
      win: "레벨 업 조건 / 아군 유닛 다섯 이상이 피해를 버티고 생존해야 합니다.",
    },
    tactics: [
      [
        "첫 손패",
        "초반 후보는 소중한 새끼거미 / 진홍회 귀족 / 피에는 피입니다. 선공이면 먼저 낼 유닛을, 후공이면 첫 공격을 막을 수단을 남기세요.",
      ],
      [
        "모험 중 선택",
        "체력이 낮은 유닛은 사용 직후 흡수까지 감안해 고르세요.",
      ],
    ],
    growth: [
      [
        "첫 목표 / 2성 혈마법",
        "시작 마나가 늘면 소중한 새끼거미 등 초반 카드를 더 일찍 쓸 수 있습니다.",
      ],
      [
        "3성 / 핏빛 격노 II",
        "강화되는 효과 / 아군을 사용하면 해당 아군의 체력을 1 흡수합니다. 아군이 내가 입힌 피해를 버티고 생존하면, 이 라운드에 그 아군에게 +2|+0을 일시 부여합니다.",
      ],
    ],
    builds: [
      {
        title: "감시자의 판금 / 주시자의 우상",
        condition: "유물 슬롯 3개",
        slots: ["R0159", "R0190", "R0109"],
        tip: "얼음 무덤으로 블라디미르가 안전하게 합류할 시간을 벌면서, 주시자의 우상(강인함 부여)과 감시자의 판금으로 여러 아군이 피해를 버티며 함께 성장하게 하세요.",
      },
      {
        title: "감시자의 판금 (선택형)",
        condition: "유물 슬롯 3개",
        slots: ["R0159"],
        choices: [
          {
            pick: 2,
            options: ["R0048", "R0058", "R0122", "R0060"],
            note: "화학공학 복제기와 별에게 선택받은 자 연계 추천",
          },
        ],
        tip: "블라디미르에게 피해를 자주 입혀 감시자의 판금 능력치와 생명력 흡수를 빠르게 키우세요.",
      },
      {
        title: "광전사의 죔쇠 / 타락한 별 조각",
        condition: "3성 / 유물 슬롯 3개",
        slots: ["R0019", "R0045", "R0025"],
        tip: "광전사의 죔쇠로 피해를 버티며 커진 아군을 블라디미르 오른쪽에서 타락한 별 조각으로 흡수하고, 트롤 왕의 왕관 압도로 넥서스를 뚫으세요.",
      },
    ],
  },
  {
    wiki,
    relicGuide,
    cardSet: {
      title: "Data Dragon 카드",
      url: "https://dd.b.pvp.net/7_12_0/set1/ko_kr/data/set1-ko_kr.json",
    },
  },
);
