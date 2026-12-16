import { edition } from "../edition";
import wiki from "@/content/sources/wiki/lillia.json";
import relicGuide from "@/content/sources/runeterra-relics/lillia.json";
import regional from "@/content/sources/dcinside/680509.json";

export default edition(
  {
    revision: { version: "1.0.0", patch: "7.12", reviewedAt: "2026-12-17" },
    overview: {
      headline: "잠든 아군의 소환 효과를 다시 쓰세요",
      intro:
        "릴리아를 재소환해 영혼을 쌓고 상대의 공격이 끝난 뒤 다음 수면을 준비하세요.",
      win: "레벨 업 조건 / 아군 또는 명소를 열다섯 이상 소환해야 합니다. ",
    },
    tactics: [
      [
        "첫 손패",
        "초반 후보는 꼬마 요정들 / 녹색숲 파수꾼 / 뇌진탕 유발자입니다. 선공이면 먼저 낼 유닛을, 후공이면 첫 공격을 막을 수단을 남기세요.",
      ],
      ["모험 중 선택", "수비 직전에 마지막 방어 유닛을 재우지 마세요."],
    ],
    growth: [
      [
        "첫 목표 / 2성 너무 졸려요",
        "시작 마나가 늘면 꼬마 요정들 등 초반 카드를 더 일찍 쓸 수 있습니다.",
      ],
      [
        "3성 / 달콤한 꿈 II",
        "강화되는 효과 / 유닛을 사용하지 않고 소환하면 해당 유닛에게 영혼 효과를 두 번 부여합니다.",
      ],
    ],
    builds: [
      {
        title: "메아리치는 영혼 / 추적자의 검",
        condition: "유물 슬롯 3개",
        slots: ["R0061", "R0040", "R0040"],
        tip: "적이 여럿 남았을 때 릴리아를 깨워 연속 타격하세요.",
      },
      {
        title: "메아리치는 영혼 / 수호자의 보주",
        condition: "유물 슬롯 3개",
        slots: ["R0061", "R0052", "R0052"],
        tip: "덱을 작게 유지해 보주 강화가 핵심 카드에 모이게 하세요.",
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
      url: "https://dd.b.pvp.net/7_12_0/set9/ko_kr/data/set9-ko_kr.json",
    },
  },
);
