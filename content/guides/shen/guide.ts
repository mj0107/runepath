import { edition } from "../edition";
import wiki from "@/content/sources/wiki/shen.json";
import relicGuide from "@/content/sources/runeterra-relics/shen.json";
import regional from "@/content/sources/dcinside/680509.json";

export default edition(
  {
    revision: { version: "1.0.0", patch: "7.12", reviewedAt: "2026-12-17" },
    overview: {
      headline: "보호막을 공격 순서에 맞추세요",
      intro: "쉔 오른쪽에 타격할 아군을 놓고 보호막이 유지될 때 교전하세요.",
      win: "레벨 업 조건 / 소환된 상태에서 이 유닛을 포함한 아군이 보호막을 5번 얻어야 합니다.",
    },
    tactics: [
      [
        "첫 손패",
        "초반 후보는 대련하는 제자 / 킨코우 제자 / 기 수호자입니다. 선공이면 먼저 낼 유닛을, 후공이면 첫 공격을 막을 수단을 남기세요.",
      ],
      [
        "모험 중 선택",
        "상대가 작은 피해로 보호막을 벗길 수 있다면 추가 방어 주문을 남기세요.",
      ],
    ],
    growth: [
      [
        "첫 목표 / 2성 경계하는 눈",
        "시작 마나가 늘면 대련하는 제자 등 초반 카드를 더 일찍 쓸 수 있습니다.",
      ],
      [
        "3성 / 킨코우의 가르침 II",
        "강화되는 효과 / 아군이 보호막을 얻을 때마다 보호막을 지닌 유닛에게 +1|+0을 부여합니다. 아군이 지원을 받으면 해당 아군에게 +0|+2를 부여합니다. 보호막을 지녔으면 대신 +2|+2를 부여합니다.",
      ],
    ],
    builds: [
      {
        title: "킨코우 전통 / 별벼림 건틀릿",
        condition: "유물 슬롯 3개",
        slots: ["R0186", "R0082", "R0026"],
        tip: "별벼림 건틀릿 시작 마나로 지원받을 아군을 먼저 전개하고 쉔을 내면, 킨코우 전통 덕분에 보호막을 줄 때마다 무작위 키워드와 마나 회복이 함께 따라옵니다.",
      },
      {
        title: "내면의 야수 / 속임수 덱",
        condition: "유물 슬롯 3개",
        slots: ["R0080", "R0116", "R0114"],
        tip: "칠흑의 방패 주문 방어막으로 제거기를 버티고, 3성·속임수 덱으로 키운 아군의 공격력을 내면의 야수 압도로 넥서스에 꽂으세요.",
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
