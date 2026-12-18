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
        "엘리스가 공격할 때마다 새끼거미들이 강해지니, 공격 횟수를 최대한 늘리세요.",
      win: "레벨 업 조건 / 라운드 시작: 이 유닛 외의 거미 셋 이상을 가져야 합니다.",
    },
    tactics: [
      [
        "첫 손패",
        "초반 후보는 새끼거미 / 주문술사 / 그림자 군도 텔스톤입니다. 선공이면 먼저 낼 유닛을, 후공이면 첫 공격을 막을 수단을 남기세요.",
      ],
      [
        "모험 중 선택",
        "수비할 때 새끼거미를 전부 소모하면 다음 공격 때 화력이 크게 떨어집니다.",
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
        tip: "엘리스가 나오자마자 정찰로 두 번 공격해, 여왕의 포옹 키워드와 새끼거미 강화를 빠르게 쌓으세요.",
      },
      {
        title: "돌풍 / 수호자의 보주",
        condition: "유물 슬롯 3개",
        slots: ["R0050", "R0052", "R0025"],
        tip: "돌풍으로 엘리스를 매 라운드 다시 내면서 수호자의 보주로 서사급 아이템을 쌓고, 아군 전체 압도로 새끼거미까지 넥서스에 피해를 넣으세요.",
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
