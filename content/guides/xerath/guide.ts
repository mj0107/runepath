import { edition } from "../edition";
import wiki from "@/content/sources/wiki/xerath.json";
import relicGuide from "@/content/sources/runeterra-relics/xerath.json";

export default edition(
  {
    revision: { version: "1.0.0", patch: "7.12", reviewedAt: "2026-12-17" },
    overview: {
      headline: "명소가 깨질 때 적이 있도록 하세요",
      intro:
        "초읽기가 짧은 명소를 연달아 파괴해 가장 강한 적부터 피해를 누적하세요.",
      win: "레벨 업 조건 / 아군 명소를 네 개 이상 파괴해야 합니다. ",
    },
    tactics: [
      [
        "첫 손패",
        "초반 후보는 파멸의 시종 / 황무지를 걷는 자 / 대지의 파동입니다. 선공이면 먼저 낼 유닛을, 후공이면 첫 공격을 막을 수단을 남기세요.",
      ],
      [
        "모험 중 선택",
        "마나 보석을 파괴하면 다음 라운드에 쓸 카드 비용이 부족할 수 있습니다.",
      ],
    ],
    growth: [
      [
        "첫 목표 / 2성 비전 연마",
        "시작 마나가 늘면 파멸의 시종 등 초반 카드를 더 일찍 쓸 수 있습니다.",
      ],
      [
        "3성 / 신흥 초월체 II",
        "강화되는 효과 / 아군 명소 또는 마나 보석 파괴 시 최강인 적에게 피해를 3 입힙니다. 최강인 적이 없으면 적 넥서스에 피해를 3 입힙니다. 둘 중 어느 것이든 여덟을 파괴했으면 태양 원판을 복원합니다. ",
      ],
    ],
    builds: [
      {
        title: "찾아낸 행운 / 별에게 선택받은 자",
        condition: "유물 슬롯 3개",
        slots: ["R0062", "R0058", "R0113"],
        tip: "주문 마나를 남겨 명소 파괴 시점을 조절하고 제라스를 강화하세요.",
      },
    ],
    acquisition:
      "조합은 RuneterraRelics에서 골랐습니다. 운영과 육성 순서는 룬길잡이의 편집 판단입니다.",
  },
  {
    wiki,
    relicGuide,
    cardSet: {
      title: "Data Dragon 카드",
      url: "https://dd.b.pvp.net/7_12_0/set5/ko_kr/data/set5-ko_kr.json",
    },
  },
);
