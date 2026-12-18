import { edition } from "../edition";
import wiki from "@/content/sources/wiki/spirit-blossom-evelynn.json";
import relicGuide from "@/content/sources/runeterra-relics/spirit-blossom-evelynn.json";
import regional from "@/content/sources/dcinside/680516.json";

export default edition(
  {
    revision: { version: "1.0.0", patch: "7.12", reviewedAt: "2026-12-17" },
    overview: {
      headline: "타격할 아군을 여러 명 준비하세요",
      intro:
        "아군 타격으로 손짓하는 시선을 만들고 추가 타격으로 비용을 낮추세요.",
      win: "레벨 업 조건 / 빼앗은 아군들이 4번 이상 타격해야 합니다. ",
    },
    tactics: [
      [
        "첫 손패",
        "초반 후보는 그림자 사기꾼 / 운명에 간청하는 자 / 군도의 표식입니다. 선공이면 먼저 낼 유닛을, 후공이면 첫 공격을 막을 수단을 남기세요.",
      ],
      [
        "모험 중 선택",
        "한 번에 큰 피해를 주는 유닛보다 여러 번 타격할 유닛이 유리합니다.",
      ],
    ],
    growth: [
      [
        "첫 목표 / 2성 유혹",
        "시작 마나가 늘면 그림자 사기꾼 등 초반 카드를 더 일찍 쓸 수 있습니다.",
      ],
      [
        "3성 / 내 거야! II",
        "강화되는 효과 / 아군이 타격하면 손에 비용이 6인 손짓하는 시선 1장을 생성하거나 이미 보유 중이면 비용이 1 감소합니다.",
      ],
    ],
    builds: [
      {
        title: "흡수된 비애 / 바위의 위력",
        condition: "유물 슬롯 3개",
        slots: ["R0138", "R0091", "R0113"],
        rune: { id: "P0857" },
        tip: "주문 마나를 비축해 첫 교전 직후 할인된 주문을 쓰세요.",
      },
      {
        title: "비밀 기술 / 메아리치는 영혼",
        condition: "유물 슬롯 3개",
        slots: ["R0085", "R0061", "R0080"],
        tip: "강화한 아군을 압도로 돌파시키면서 다음 손짓하는 시선을 준비하세요.",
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
