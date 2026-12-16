import { edition } from "../edition";
import wiki from "@/content/sources/wiki/jinx.json";
import relicGuide from "@/content/sources/runeterra-relics/jinx.json";
import regional from "@/content/sources/dcinside/680510.json";

export default edition(
  {
    revision: { version: "1.0.0", patch: "7.12", reviewedAt: "2026-12-17" },
    overview: {
      headline: "버릴 카드도 피해로 계산하세요",
      intro:
        "값싼 카드 사용과 버리기를 이어 적 전열을 정리하고 빈 손으로 징크스의 레벨 업을 노리세요.",
      win: "레벨 업 조건 / 소환된 상태에서 손에카드가 없어야 합니다.",
    },
    tactics: [
      [
        "첫 손패",
        "초반 후보는 자운 부랑아 / 파괴단 신참 / 임시방편입니다. 선공이면 먼저 낼 유닛을, 후공이면 첫 공격을 막을 수단을 남기세요.",
      ],
      ["모험 중 선택", "버리기 전에 꼭 필요한 피해 주문은 먼저 쓰세요."],
    ],
    growth: [
      [
        "첫 목표 / 2성 난장판 벌이기",
        "시작 마나가 늘면 자운 부랑아 등 초반 카드를 더 일찍 쓸 수 있습니다.",
      ],
      [
        "3성 / 죽기밖에 더하겠어? II",
        "강화되는 효과 / 카드 1장을 사용하거나 버리면 적 넥서스에 피해를 1, 무작위 적 유닛 하나에 피해를 1 입힙니다.",
      ],
    ],
    builds: [
      {
        title: "난폭한 말괄량이의 폭발력 / 킨드레드의 표식",
        condition: "유물 슬롯 3개",
        slots: ["R0036", "R0185", "R0065"],
        tip: "넥서스를 먼저 때리고 손패가 많을 때 징크스를 내서 버리는 횟수를 늘리세요.",
      },
      {
        title: "루덴의 폭풍 / 역조 포대",
        condition: "유물 슬롯 3개",
        slots: ["R0017", "R0034", "R0034"],
        tip: "약탈을 준비한 뒤 포격을 이어 가며 루덴으로 각 스킬 피해를 높이세요.",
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
