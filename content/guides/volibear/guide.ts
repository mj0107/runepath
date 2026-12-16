import { edition } from "../edition";
import wiki from "@/content/sources/wiki/volibear.json";
import relicGuide from "@/content/sources/runeterra-relics/volibear.json";
import regional from "@/content/sources/dcinside/652161.json";

export default edition(
  {
    revision: { version: "1.0.0", patch: "7.12", reviewedAt: "2026-12-17" },
    overview: {
      headline: "첫 처치로 폭풍의 인장을 모으세요",
      intro:
        "작은 유닛을 교환해 인장을 쌓고 할인된 볼리베어로 적 전열을 정리하세요.",
      win: "레벨 업 조건 / 라운드 종료: 내가 피해를 50 이상 입혀야 합니다. ",
    },
    tactics: [
      [
        "첫 손패",
        "초반 후보는 흉터 없는 약탈자 / 얼음계곡 궁수 / 급속 냉각입니다. 선공이면 먼저 낼 유닛을, 후공이면 첫 공격을 막을 수단을 남기세요.",
      ],
      ["모험 중 선택", "다른 거대 유닛을 먼저 내면 모은 인장을 소비합니다."],
    ],
    growth: [
      [
        "첫 목표 / 2성 천공 분열",
        "시작 마나가 늘면 흉터 없는 약탈자 등 초반 카드를 더 일찍 쓸 수 있습니다.",
      ],
      [
        "3성 / 지면 아래의 천둥 II",
        "강화되는 효과 / 유닛을 살해하면 폭풍의 인장 둘을 소환합니다.",
      ],
    ],
    builds: [
      {
        title: "별벼림 건틀릿 / 차원문 친구들",
        condition: "유물 슬롯 3개",
        slots: ["R0082", "R0066", "R0060"],
        tip: "추가 아군으로 비용을 낮추고 소환 피해를 견딜 아군을 남기세요.",
      },
      {
        title: "정지 명령 / 별벼림 건틀릿",
        condition: "유물 슬롯 3개",
        slots: ["R0108", "R0082", "R0066"],
        tip: "초반 전투에서 처치 횟수를 늘려 볼리베어를 빠르게 내세요.",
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
