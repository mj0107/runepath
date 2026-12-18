import { edition } from "../edition";
import wiki from "@/content/sources/wiki/spirit-blossom-yasuo.json";
import relicGuide from "@/content/sources/runeterra-relics/spirit-blossom-yasuo.json";
import regional from "@/content/sources/dcinside/680516.json";

export default edition(
  {
    revision: { version: "1.0.0", patch: "7.12", reviewedAt: "2026-12-17" },
    overview: {
      headline: "폭풍 전달자가 된 카드를 확인하세요",
      intro:
        "손패의 폭풍 전달자를 먼저 사용하고 다음 전달자를 쓸 마나를 남기세요.",
      win: "레벨 업 조건 / 15회 이상 폭풍 결집을 시전해야 합니다. ",
    },
    tactics: [
      [
        "첫 손패",
        "초반 후보는 영감을 주는 스승 / 깨어난 영혼 / 영혼과의 교감입니다. 선공이면 먼저 낼 유닛을, 후공이면 첫 공격을 막을 수단을 남기세요.",
      ],
      [
        "모험 중 선택",
        "고비용 카드만 남겨 두면 폭풍 결집을 이어 가기 어렵습니다.",
      ],
    ],
    growth: [
      [
        "첫 목표 / 2성 성찰의 바람",
        "시작 마나가 늘면 영감을 주는 스승 등 초반 카드를 더 일찍 쓸 수 있습니다.",
      ],
      [
        "3성 / 폭풍전야 II",
        "강화되는 효과 / 라운드 시작 후 폭풍 전달자 사용: 폭풍 전달자가 아직 없는 경우 손에 있는 무작위 카드가 폭풍 전달자가 됩니다. 카드를 사용하면 폭풍 결집을 시전합니다.",
      ],
    ],
    builds: [
      {
        title: "야스오의 바람검 / 완성형 마공학 핵",
        condition: "유물 슬롯 3개",
        slots: ["R0103", "R0125", "R0020"],
        rune: { id: "P0084" },
        tip: "매 라운드 챔피언 주문으로 카드 사용 기회를 확보하세요.",
      },
      {
        title: "완성형 마공학 핵 / 주문술사의 교향곡",
        condition: "유물 슬롯 3개",
        slots: ["R0125", "R0086", "R0066"],
        tip: "추가 아군으로 수비하면서 생성 주문을 이어 쓰세요.",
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
