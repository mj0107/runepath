import { edition } from "../edition";
import wiki from "@/content/sources/wiki/ornn.json";
import relicGuide from "@/content/sources/runeterra-relics/ornn.json";
import regional from "@/content/sources/dcinside/652161.json";

export default edition(
  {
    revision: { version: "1.0.0", patch: "7.12", reviewedAt: "2026-12-17" },
    overview: {
      headline: "같은 장비를 매 라운드 벼리세요",
      intro:
        "시간과 헌신을 장착한 아군에게 쓰고 오른이 강한 장비를 복사하게 하세요.",
      win: "레벨 업 조건 / 아군 하나가 한 번의 타격으로 피해를 8 이상 입혀야 합니다. ",
    },
    tactics: [
      [
        "첫 손패",
        "초반 후보는 수습 무기 제작자 / 타고난 장인입니다. 선공이면 먼저 낼 유닛을, 후공이면 첫 공격을 막을 수단을 남기세요.",
      ],
      [
        "모험 중 선택",
        "장비가 돌아와도 다시 장착할 마나가 필요하니 착용자를 지키세요.",
      ],
    ],
    growth: [
      [
        "첫 목표 / 2성 내 작품이다",
        "시작 마나가 늘면 수습 무기 제작자 등 초반 카드를 더 일찍 쓸 수 있습니다.",
      ],
      [
        "3성 / 달콤한 고독 II",
        "강화되는 효과 / 라운드 시작: 손에 비용이 0인 일회용 시간과 헌신 1장을 생성합니다.라운드마다 처음으로 단련하면 다시 단련합니다.",
      ],
    ],
    builds: [
      {
        title: "정지 명령 / 유령 가위",
        condition: "유물 슬롯 3개",
        slots: ["R0108", "R0092", "R0085"],
        tip: "단조로 키운 아군을 오른쪽에 두고 공격해 복제하세요.",
      },
      {
        title: "별벼림 건틀릿 / 죽음의 항거",
        condition: "유물 슬롯 3개",
        slots: ["R0082", "R0059", "R0092"],
        tip: "시작 마나로 장비 전개를 당기고 오른이 등장할 공간을 남기세요.",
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
      url: "https://dd.b.pvp.net/7_12_0/set6cde/ko_kr/data/set6cde-ko_kr.json",
    },
  },
);
