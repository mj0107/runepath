import { edition } from "../edition";
import wiki from "@/content/sources/wiki/ahri.json";
import relicGuide from "@/content/sources/runeterra-relics/ahri.json";
import regional from "@/content/sources/dcinside/680509.json";

export default edition(
  {
    revision: { version: "1.0.0", patch: "7.12", reviewedAt: "2026-12-17" },
    overview: {
      headline: "아리 오른쪽에 다시 쓸 아군을 두세요",
      intro:
        "귀환한 아군을 다시 내서 영혼을 쌓고 아리가 자리를 바꿔 가며 공격하게 하세요.",
      win: "레벨 업 조건 / 유닛 다섯 이상을 귀환시켜야 합니다. ",
    },
    tactics: [
      [
        "첫 손패",
        "초반 후보는 춤추는 물방울 / 대련하는 제자 / 매혹입니다. 선공이면 먼저 낼 유닛을, 후공이면 첫 공격을 막을 수단을 남기세요.",
      ],
      [
        "모험 중 선택",
        "귀환시킨 아군을 다시 낼 마나가 없으면 다음 수비가 비게 됩니다.",
      ],
    ],
    growth: [
      [
        "첫 목표 / 2성 전생의 속삭임",
        "시작 마나가 늘면 춤추는 물방울 등 초반 카드를 더 일찍 쓸 수 있습니다.",
      ],
      [
        "3성 / 영혼의 축복 II",
        "강화되는 효과 / 아군 하나를 소환하거나 귀환시키면 영혼 효과를 부여합니다.",
      ],
    ],
    builds: [
      {
        title: "메아리치는 영혼 / 찾아낸 행운",
        condition: "6성 / 유물 슬롯 3개",
        slots: ["R0061", "R0062", "R0065"],
        tip: "넥서스를 먼저 타격하고 약탈 할인으로 아리를 다시 내세요.",
      },
      {
        title: "별에게 선택받은 자 / 용맹의 찬가",
        condition: "유물 슬롯 3개",
        slots: ["R0058", "R0037", "R0113"],
        tip: "아리의 공격력을 먼저 높여 자리를 바꿀 때마다 큰 피해를 주세요.",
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
      url: "https://dd.b.pvp.net/7_12_0/set5/ko_kr/data/set5-ko_kr.json",
    },
  },
);
