import { edition } from "../edition";
import wiki from "@/content/sources/wiki/elise.json";
import relicGuide from "@/content/sources/runeterra-relics/elise.json";
import regional from "@/content/sources/dcinside/652162.json";

export default edition(
  {
    revision: { version: "1.0.0", patch: "7.12", reviewedAt: "2026-12-17" },
    overview: {
      headline: "새끼거미를 공격에 계속 보내세요",
      intro:
        "엘리스가 불러낸 거미가 다음 공격에서 강화되도록 공격 횟수를 늘리세요.",
      win: "레벨 업 조건 / 라운드 시작: 이 유닛 외의 거미 셋 이상을 가져야 합니다.",
    },
    tactics: [
      [
        "첫 손패",
        "초반 후보는 새끼거미 / 주문술사 / 그림자 군도 텔스톤입니다. 선공이면 먼저 낼 유닛을, 후공이면 첫 공격을 막을 수단을 남기세요.",
      ],
      [
        "모험 중 선택",
        "수비에 거미를 전부 쓰면 다음 공격의 압박이 줄어듭니다.",
      ],
    ],
    growth: [
      [
        "첫 목표 / 2성 거미줄의 희생양",
        "시작 마나가 늘면 새끼거미 등 초반 카드를 더 일찍 쓸 수 있습니다.",
      ],
      [
        "3성 / 거미 여왕 II",
        "강화되는 효과 / 아군이 공격 시 아군 새끼거미 모두에게 어디에 있든 +1|+0 및 아군 챔피언의 이로운 키워드를 부여합니다.",
      ],
    ],
    builds: [
      {
        title: "여왕의 포옹 / 돌풍",
        condition: "유물 슬롯 3개",
        slots: ["R0150", "R0050", "R0061"],
        tip: "엘리스가 나오는 즉시 공격해 새끼거미를 더 남기세요.",
      },
      {
        title: "돌풍 / 수호자의 보주",
        condition: "유물 슬롯 3개",
        slots: ["R0050", "R0052", "R0025"],
        tip: "소환 강화와 압도를 조합해 작은 거미도 넥서스 피해에 보태세요.",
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
      url: "https://dd.b.pvp.net/7_12_0/set1/ko_kr/data/set1-ko_kr.json",
    },
  },
);
