import { edition } from "../edition";
import wiki from "@/content/sources/wiki/nautilus.json";
import relicGuide from "@/content/sources/runeterra-relics/nautilus.json";
import regional from "@/content/sources/dcinside/680511.json";

export default edition(
  {
    revision: { version: "1.0.0", patch: "7.12", reviewedAt: "2026-12-17" },
    overview: {
      headline: "폐기와 뽑기로 침몰을 앞당기세요",
      intro:
        "덱이 15장 이하가 되면 바다괴물이 강해집니다. 노틸러스가 레벨 업한 뒤 비용이 줄어든 바다괴물을 펼치세요.",
      win: "레벨 업 조건 / 침몰 상태가 되어야 합니다. 레벨 업하면 비용이 4 이상인 폐기된아군 추종자들을 내 덱에 복사합니다.",
    },
    tactics: [
      [
        "첫 손패",
        "초반 후보는 쓰레기 수거꾼 / 툴툴민달팽이 / 묵직한 금속입니다. 선공이면 먼저 낼 유닛을, 후공이면 첫 공격을 막을 수단을 남기세요.",
      ],
      ["모험 중 선택", "비싼 바다괴물보다 첫 공격을 막을 추종자를 우선하세요."],
    ],
    growth: [
      [
        "첫 목표 / 2성 끝없는 전진",
        "시작 마나가 늘면 쓰레기 수거꾼 등 초반 카드를 더 일찍 쓸 수 있습니다.",
      ],
      [
        "3성 / 심해의 메아리 II",
        "강화되는 효과 / 침몰은 뽑거나 폐기한 카드 5장당 추가로 +1|+1을 부여합니다.",
      ],
    ],
    builds: [
      {
        title: "속임수 덱 / 별벼림 건틀릿",
        condition: "유물 슬롯 3개",
        slots: ["R0116", "R0082", "R0080"],
        tip: "뽑기로 침몰 시점을 당기고 압도로 방어선을 넘으세요.",
      },
      {
        title: "별벼림 건틀릿 / 이글거리는 광휘",
        condition: "유물 슬롯 3개",
        slots: ["R0082", "R0123", "R0080"],
        tip: "시작 마나로 전개를 앞당기고 넓은 전열에 강화 효과를 나눠 주세요.",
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
      url: "https://dd.b.pvp.net/7_12_0/set2/ko_kr/data/set2-ko_kr.json",
    },
  },
);
