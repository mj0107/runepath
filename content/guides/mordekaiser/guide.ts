import { edition } from "../edition";
import wiki from "@/content/sources/wiki/mordekaiser.json";
import relicGuide from "@/content/sources/runeterra-relics/mordekaiser.json";
import regional from "@/content/sources/dcinside/652162.json";

export default edition(
  {
    revision: { version: "1.0.0", patch: "7.12", reviewedAt: "2026-12-17" },
    overview: {
      headline: "희생할 아군과 돌아올 자리를 준비하세요",
      intro:
        "불멸을 걸어 둔 아군을 처치해 다시 불러내고 소환 효과를 반복하세요.",
      win: "레벨 업 조건 / 아군이 열다섯 이상 사망해야 합니다. 공격력이 5 이상인 아군은 두 배로 계산됩니다.",
    },
    tactics: [
      [
        "첫 손패",
        "초반 후보는 족쇄를 찬 유령 / 군단 폭탄병 / 사악한 연회입니다. 선공이면 먼저 낼 유닛을, 후공이면 첫 공격을 막을 수단을 남기세요.",
      ],
      ["모험 중 선택", "전장 6칸이 꽉 차면 불멸로 되살아날 유닛이 소환되지 못하고 사라지니 빈 자리를 남겨 두세요."],
    ],
    growth: [
      [
        "첫 목표 / 2성 세 번의 삶",
        "시작 마나가 늘면 족쇄를 찬 유령 등 초반 카드를 더 일찍 쓸 수 있습니다.",
      ],
      [
        "3성 / 두 번의 죽음 II",
        "강화되는 효과 / 라운드 시작: 손에 비용이 2인 불멸 1장을 생성하거나 이미 보유 중이면 비용을 1 감소시킵니다.",
      ],
    ],
    builds: [
      {
        title: "별벼림 건틀릿 / 그림자의 사도",
        condition: "유물 슬롯 3개",
        slots: ["R0082", "R0060", "R0045"],
        tip: "모데카이저 오른쪽에 소환 효과가 좋은 아군을 두고 공격하면, 타락한 별 조각으로 흡수·처치한 뒤 불멸로 다시 불러낼 수 있습니다.",
      },
      {
        title: "별벼림 건틀릿 / 그림자의 사도",
        condition: "유물 슬롯 3개",
        slots: ["R0082", "R0060", "R0066"],
        tip: "아군을 늘려 그림자의 사도로 모데카이저 비용을 줄이되, 소환 시 전체 3피해에 아군이 전멸해 수비가 비지 않도록 주의하세요.",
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
