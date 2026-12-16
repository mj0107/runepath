import { edition } from "../edition";
import wiki from "@/content/sources/wiki/samira.json";
import relicGuide from "@/content/sources/runeterra-relics/samira.json";
import regional from "@/content/sources/dcinside/680508.json";

export default edition(
  {
    revision: { version: "1.0.0", patch: "7.12", reviewedAt: "2026-12-17" },
    overview: {
      headline: "첫 피해 뒤에 비싼 카드를 쓰세요",
      intro:
        "넥서스를 먼저 건드리고 할인받은 카드부터 연속으로 사용해 결집하세요.",
      win: "레벨 업 조건 / 소환된 상태에서 카드를 6장 사용해야 합니다. 공격 토큰을 가지고 라운드를 시작하면 초기화됩니다. ",
    },
    tactics: [
      [
        "첫 손패",
        "초반 후보는 우아한 칼날 / 대담한 철거공 / 스타일리쉬한 사격입니다. 선공이면 먼저 낼 유닛을, 후공이면 첫 공격을 막을 수단을 남기세요.",
      ],
      [
        "모험 중 선택",
        "공격 토큰이 남았을 때 결집 조건을 완성하지 않도록 사용 횟수를 세세요.",
      ],
    ],
    growth: [
      [
        "첫 목표 / 2성 스타일을 담아 적에게",
        "시작 마나가 늘면 우아한 칼날 등 초반 카드를 더 일찍 쓸 수 있습니다.",
      ],
      [
        "3성 / 현상금 획득 II",
        "강화되는 효과 / 라운드마다 처음으로 적 넥서스에 피해를 입히면 다음으로 사용하는 카드의 비용이 3 감소합니다.",
      ],
    ],
    builds: [
      {
        title: "별에게 선택받은 자 / 완성형 마공학 핵",
        condition: "유물 슬롯 3개",
        slots: ["R0058", "R0125", "R0123"],
        tip: "생성 카드를 이어 써 사미라를 키우면서 다른 공격수도 강화하세요.",
      },
      {
        title: "스웨인의 까마귀 군대 / 장전된 화약",
        condition: "유물 슬롯 3개",
        slots: ["R0104", "R0065", "R0062"],
        tip: "시작 피해로 사미라를 할인해 첫 라운드부터 카드 사용 횟수를 쌓으세요.",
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
      url: "https://dd.b.pvp.net/7_12_0/set7/ko_kr/data/set7-ko_kr.json",
    },
  },
);
