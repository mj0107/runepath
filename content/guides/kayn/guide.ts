import { edition } from "../edition";
import wiki from "@/content/sources/wiki/kayn.json";
import relicGuide from "@/content/sources/runeterra-relics/kayn.json";
import regional from "@/content/sources/dcinside/680514.json";

export default edition(
  {
    revision: { version: "1.0.0", patch: "7.12", reviewedAt: "2026-12-17" },
    overview: {
      headline: "처치할 수 있는 적부터 타격하세요",
      intro:
        "두 번 타격한 뒤 체력이 부족하면 라아스트로, 마지막 피해가 필요하면 그림자 암살자로 변신하세요.",
      win: "레벨 업 조건 / 이 유닛이 두 번 타격해야 합니다. 레벨 업하면 귀환합니다.",
    },
    tactics: [
      [
        "첫 손패",
        "초반 후보는 전설을 쫓는 자 / 놀란 쿵쿵이 / 중대한 선택입니다. 선공이면 먼저 낼 유닛을, 후공이면 첫 공격을 막을 수단을 남기세요.",
      ],
      [
        "모험 중 선택",
        "보호막을 벗기고 타격해야 처치 보너스로 다음 교전을 준비할 수 있습니다.",
      ],
    ],
    growth: [
      [
        "첫 목표 / 2성 적합한 주인",
        "시작 마나가 늘면 전설을 쫓는 자 등 초반 카드를 더 일찍 쓸 수 있습니다.",
      ],
      [
        "3성 / 정수 수확 II",
        "강화되는 효과 / 아군 유닛이 다른 유닛을 처치하면 해당 아군에게 +2|+2를 부여하고 체력을 전부 회복합니다. ",
      ],
    ],
    builds: [
      {
        title: "다르킨의 검 / 별벼림 건틀릿",
        condition: "유물 슬롯 3개",
        slots: ["R0147", "R0082", "R0040"],
        tip: "시작 마나로 케인을 앞당기고 소환 타격 후 공격으로 변신하세요.",
      },
      {
        title: "추적자의 검 / 추적자의 검",
        condition: "유물 슬롯 3개",
        slots: ["R0040", "R0040", "R0020"],
        tip: "적 두 명이 전개될 때까지 기다려 소환 한 번에 두 타격을 노리세요.",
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
