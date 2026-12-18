import { edition } from "../edition";
import wiki from "@/content/sources/wiki/spirit-blossom-kindred.json";
import relicGuide from "@/content/sources/runeterra-relics/spirit-blossom-kindred.json";
import regional from "@/content/sources/dcinside/680516.json";

export default edition(
  {
    revision: { version: "1.0.0", patch: "7.12", reviewedAt: "2026-12-17" },
    overview: {
      headline: "표식을 확인한 뒤 교환하세요",
      intro:
        "작은 유닛부터 교환해 야수의 광기를 만들고 비용이 줄었을 때 쓰세요.",
      win: "레벨 업 조건 / 표식이 있는 적 다섯이 사망하고 야수 공격이 이뤄지면 하나가 되어 레벨 업합니다.",
    },
    tactics: [
      [
        "첫 손패",
        "초반 후보는 복수의 임프 / 죽음을 내다보는 자 / 화살 세례입니다. 선공이면 먼저 낼 유닛을, 후공이면 첫 공격을 막을 수단을 남기세요.",
      ],
      [
        "모험 중 선택",
        "라운드 시작 표식이 무작위이므로 처치 순서를 미리 확정하지 마세요.",
      ],
    ],
    growth: [
      [
        "첫 목표 / 2성 차오르는 공포",
        "시작 마나가 늘면 복수의 임프 등 초반 카드를 더 일찍 쓸 수 있습니다.",
      ],
      [
        "3성 / 킨드레드의 표식 II",
        "강화되는 효과 / 라운드 시작: 무작위 적에게 표식을 남깁니다.아무 유닛이든 사망하면 손에 야수의 광기 1장을 생성하거나 이미 보유 중이면 비용을 1 감소시킵니다.",
      ],
    ],
    builds: [
      {
        title: "메아리치는 영혼 / 대장군의 대책",
        condition: "유물 슬롯 3개",
        slots: ["R0061", "R0020", "R0080"],
        rune: { id: "P0084" },
        tip: "챔피언 주문으로 교전 기회를 늘리고 남은 아군으로 압도 피해를 주세요.",
      },
      {
        title: "화학공학 복제기 / 얼음 무덤",
        condition: "유물 슬롯 3개",
        slots: ["R0048", "R0109", "R0080"],
        rune: { id: "P0819" },
        tip: "복제기를 쓸 수 있을 때까지 수비하고 할인된 주문을 이어 쓰세요.",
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
      url: "https://dd.b.pvp.net/7_12_0/tpoc/ko_kr/data/tpoc-ko_kr.json",
    },
  },
);
