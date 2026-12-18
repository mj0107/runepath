import { edition } from "../edition";
import wiki from "@/content/sources/wiki/thresh.json";
import relicGuide from "@/content/sources/runeterra-relics/thresh.json";
import regional from "@/content/sources/dcinside/652162.json";

export default edition(
  {
    revision: { version: "1.0.0", patch: "7.12", reviewedAt: "2026-12-17" },
    overview: {
      headline: "쓰레쉬가 볼 수 있게 교환하세요",
      intro:
        "쓰레쉬를 낸 뒤 작은 유닛들을 교환하고 레벨 업 공격으로 지원 챔피언을 부르세요.",
      win: "레벨 업 조건 / 소환된 상태에서 유닛 여섯 이상이 사망해야 합니다.",
    },
    tactics: [
      [
        "첫 손패",
        "초반 후보는 날개와 파도 / 간수의 사냥감 / 사악한 연회입니다. 선공이면 먼저 낼 유닛을, 후공이면 첫 공격을 막을 수단을 남기세요.",
      ],
      [
        "모험 중 선택",
        "모험에서는 소환만으로도 강한 고비용 챔피언을 고르세요.",
      ],
    ],
    growth: [
      [
        "첫 목표 / 2성 이리 나와, 놀아보자!",
        "시작 마나가 늘면 날개와 파도 등 초반 카드를 더 일찍 쓸 수 있습니다.",
      ],
      [
        "3성 / 비명을 음미하다 II",
        "강화되는 효과 / 라운드 시작: 이전 라운드에 사망한 유닛 하나당 무작위 아군 하나에게 +1|+1 및 사망한 유닛의 모든 키워드를 부여합니다.",
      ],
    ],
    builds: [
      {
        title: "영혼 랜턴 / 별 보석",
        condition: "유물 슬롯 3개",
        slots: ["R0139", "R0043", "R0050"],
        tip: "돌풍의 정찰로 영혼 랜턴 공격 효과를 두 번 터뜨려 덱에서 챔피언을 부르고, 손으로 뽑은 챔피언은 별 보석 할인으로 저렴하게 내세요.",
      },
      {
        title: "영혼 랜턴 / 그림자의 사도",
        condition: "유물 슬롯 3개",
        slots: ["R0139", "R0060", "R0064"],
        tip: "값싼 아군을 깔아 그림자의 사도로 쓰레쉬를 일찍 내고, 수호자의 서약으로 덱에 2레벨 챔피언을 채워 영혼 랜턴으로 계속 불러내세요.",
      },
    ],
  },
  {
    wiki,
    relicGuide,
    regional,
    cardSet: {
      title: "Data Dragon 카드",
      url: "https://dd.b.pvp.net/7_12_0/set1/ko_kr/data/set1-ko_kr.json",
    },
  },
);
