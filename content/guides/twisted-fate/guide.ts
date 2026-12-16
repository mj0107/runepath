import { edition } from "../edition";
import wiki from "@/content/sources/wiki/twisted-fate.json";
import relicGuide from "@/content/sources/runeterra-relics/twisted-fate.json";
import regional from "@/content/sources/dcinside/680511.json";

export default edition(
  {
    revision: { version: "1.0.0", patch: "7.12", reviewedAt: "2026-12-17" },
    overview: {
      headline: "세 번째 카드까지 마나를 남기세요",
      intro:
        "저비용 카드를 이어 쓰고 트위스티드 페이트가 나온 뒤 뽑기를 집중하세요.",
      win: "레벨 업 조건 / 소환된 상태에서 카드 9장을 뽑아야 합니다. ",
    },
    tactics: [
      [
        "첫 손패",
        "초반 후보는 당구 사기꾼 / 암상인 / 총알은 비를 타고입니다. 선공이면 먼저 낼 유닛을, 후공이면 첫 공격을 막을 수단을 남기세요.",
      ],
      ["모험 중 선택", "손패가 가득 차면 생성 카드와 뽑기가 모두 낭비됩니다."],
    ],
    growth: [
      [
        "첫 목표 / 2성 뽑기 운",
        "시작 마나가 늘면 당구 사기꾼 등 초반 카드를 더 일찍 쓸 수 있습니다.",
      ],
      [
        "3성 / 만능 카드 II",
        "강화되는 효과 / 라운드마다 세 번째로 카드를 사용하면 손에 비용이 1인 만능 카드 하나를 생성합니다. ",
      ],
    ],
    builds: [
      {
        title: "운명의 덱 / 이글거리는 광휘",
        condition: "유물 슬롯 3개",
        slots: ["R0134", "R0123", "R0061"],
        tip: "저렴한 유닛을 여럿 전개하고 운명 카드로 공격을 보조하세요.",
      },
      {
        title: "스웨인의 까마귀 군대 / 장전된 화약",
        condition: "유물 슬롯 3개",
        slots: ["R0104", "R0065", "R0061"],
        tip: "시작 피해로 소환을 앞당긴 뒤 파란색 카드로 다음 사용을 준비하세요.",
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
      url: "https://dd.b.pvp.net/7_12_0/set2/ko_kr/data/set2-ko_kr.json",
    },
  },
);
