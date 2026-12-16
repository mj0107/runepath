import { edition } from "../edition";
import wiki from "@/content/sources/wiki/varus.json";
import relicGuide from "@/content/sources/runeterra-relics/varus.json";
import regional from "@/content/sources/dcinside/680514.json";

export default edition(
  {
    revision: { version: "1.0.0", patch: "7.12", reviewedAt: "2026-12-17" },
    overview: {
      headline: "강화 주문 한 장으로 두 명을 키우세요",
      intro:
        "바루스를 최강으로 유지하고 옆 아군에게 강화 주문을 걸어 활을 키우세요.",
      win: "레벨 업 조건 / 아군 일곱 이상을 대상으로 지정해야 합니다. ",
    },
    tactics: [
      [
        "첫 손패",
        "초반 후보는 베푸는 자 / 루나리 광신도 / 중대한 선택입니다. 선공이면 먼저 낼 유닛을, 후공이면 첫 공격을 막을 수단을 남기세요.",
      ],
      [
        "모험 중 선택",
        "주문을 쓰기 전에 복사 받을 최강 아군이 누구인지 확인하세요.",
      ],
    ],
    growth: [
      [
        "첫 목표 / 2성 타락의 선물",
        "시작 마나가 늘면 베푸는 자 등 초반 카드를 더 일찍 쓸 수 있습니다.",
      ],
      [
        "3성 / 역병의 축복 II",
        "강화되는 효과 / 아군에게 단일 대상 주문을 사용하면 최강인 아군에게도 똑같이 적용됩니다.",
      ],
    ],
    builds: [
      {
        title: "숨겨진 고서 / 비밀 기술",
        condition: "유물 슬롯 3개",
        slots: ["R0113", "R0085", "R0037"],
        tip: "작은 강화부터 적용한 다음 공격력을 두 배로 올리세요.",
      },
      {
        title: "용맹의 찬가 / 사라진 양피지",
        condition: "유물 슬롯 3개",
        slots: ["R0037", "R0015", "R0001"],
        tip: "첫 공격 후 레벨 업해 결집하고 커진 활로 다시 공격하세요.",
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
