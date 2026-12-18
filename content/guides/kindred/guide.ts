import { edition } from "../edition";
import wiki from "@/content/sources/wiki/kindred.json";
import relicGuide from "@/content/sources/runeterra-relics/kindred.json";
import regional from "@/content/sources/dcinside/652162.json";

export default edition(
  {
    revision: { version: "1.0.0", patch: "7.12", reviewedAt: "2026-12-17" },
    overview: {
      headline: "사냥감을 첫 희생에 쓰세요",
      intro:
        "킨드레드를 낸 다음 사냥감을 처치해 적에게 표식을 붙이고 라운드 종료까지 기다리세요.",
      win: "레벨 업 조건 / 소환된 상태에서 이 유닛의 표식이 있는 적 둘 이상을 살해해야 합니다. ",
    },
    tactics: [
      [
        "첫 손패",
        "초반 후보는 날개와 파도 / 흐릿한 우상 / 칠흑의 창입니다. 선공이면 먼저 낼 유닛을, 후공이면 첫 공격을 막을 수단을 남기세요.",
      ],
      [
        "모험 중 선택",
        "표식이 붙은 적에게 별도의 처치 주문을 쓰면 자원이 낭비됩니다.",
      ],
    ],
    growth: [
      [
        "첫 목표 / 2성 죽음의 원",
        "시작 마나가 늘면 날개와 파도 등 초반 카드를 더 일찍 쓸 수 있습니다.",
      ],
      [
        "3성 / 잿빛 회귀 II",
        "강화되는 효과 / 라운드 시작: 사냥감 카드가 없으면 하나를 소환합니다.아군 또는 표식을 받은 유닛을 살해하면 적 넥서스에 피해를 2 입힙니다.",
      ],
    ],
    builds: [
      {
        title: "킨드레드의 표식 / 소용돌이 칼날",
        condition: "유물 슬롯 3개",
        slots: ["R0185", "R0160", "R0061"],
        tip: "다시 소환할 아군을 확보하고 희생 시점을 나눠 표식을 활용하세요.",
      },
      {
        title: "불사 활용 (선택형)",
        condition: "유물 슬롯 3개",
        slots: [],
        choices: [
          {
            pick: 1,
            options: ["R0185", "R0166", "R0007"],
            note: "불사 부여 · 추천순",
          },
          {
            pick: 2,
            options: ["R0040", "R0052", "R0018"],
            repeatable: true,
            note: "소환 효과 활용",
          },
        ],
        tip: "불사가 붙은 킨드레드에 챔피언 주문을 반복 사용해 선택한 소환 유물 효과를 여러 번 터뜨리세요.",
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
      url: "https://dd.b.pvp.net/7_12_0/set4/ko_kr/data/set4-ko_kr.json",
    },
  },
);
