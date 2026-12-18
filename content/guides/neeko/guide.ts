import { edition } from "../edition";
import wiki from "@/content/sources/wiki/neeko.json";
import relicGuide from "@/content/sources/runeterra-relics/neeko.json";
import regional from "@/content/sources/dcinside/680514.json";

export default edition(
  {
    revision: { version: "1.0.0", patch: "7.12", reviewedAt: "2026-12-17" },
    overview: {
      headline: "서로 다른 종족을 모으세요",
      intro:
        "공격에 참여한 종족을 늘려 니코를 레벨 업하고 종족이 있는 아군을 함께 키우세요.",
      win: "레벨 업 조건 / 공격: 공격한 유닛의 종족이 6종 이상이어야 합니다.",
    },
    tactics: [
      [
        "첫 손패",
        "초반 후보는 새끼 서리털가죽 / 다발그물 직조거미 / 형상 분리입니다. 선공이면 먼저 낼 유닛을, 후공이면 첫 공격을 막을 수단을 남기세요.",
      ],
      [
        "모험 중 선택",
        "전장에 없는 종족을 먼저 골라 할인받고 중복 종족은 방어에 쓰세요.",
      ],
    ],
    growth: [
      [
        "첫 목표 / 2성 나 니코 아니다",
        "시작 마나가 늘면 새끼 서리털가죽 등 초반 카드를 더 일찍 쓸 수 있습니다.",
      ],
      [
        "3성 / 야생의 조화 II",
        "강화되는 효과 / 라운드마다 처음으로 사용하는 전장에 있는 아군과 종족이 다른 아군의 비용이 2 감소합니다.",
      ],
    ],
    builds: [
      {
        title: "메아리치는 영혼 / 이글거리는 광휘",
        condition: "유물 슬롯 3개",
        slots: ["R0061", "R0123", "R0052"],
        tip: "메아리치는 영혼으로 덱에 니코를 늘리고, 저렴한 챔피언 주문으로 변신·재소환을 반복해 수호자의 보주 서사급 아이템을 여러 번 쌓으세요.",
      },
      {
        title: "메아리치는 영혼 / 공포분쇄 도끼",
        condition: "유물 슬롯 3개",
        slots: ["R0061", "R0097", "R0080"],
        tip: "공격 전에 여러 종족 아군을 펼쳐, 공포분쇄 도끼 가속과 내면의 야수 압도·종족 보너스를 함께 터뜨리세요.",
      },
    ],
  },
  {
    wiki,
    relicGuide,
    regional,
    cardSet: {
      title: "Data Dragon 카드",
      url: "https://dd.b.pvp.net/7_12_0/set7b/ko_kr/data/set7b-ko_kr.json",
    },
  },
);
