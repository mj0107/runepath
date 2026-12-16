import { edition } from "../edition";
import wiki from "@/content/sources/wiki/the-poro-king.json";
import relicGuide from "@/content/sources/runeterra-relics/the-poro-king.json";
import regional from "@/content/sources/dcinside/680514.json";

export default edition(
  {
    revision: { version: "1.0.0", patch: "7.12", reviewedAt: "2026-12-17" },
    overview: {
      headline: "라운드가 끝날 때 키워드를 세세요",
      intro:
        "서로 다른 능력을 가진 포로를 남겨 다음 라운드 시작에 전열 전체를 키우세요.",
      win: "레벨 업 조건 / 다른 신규 포로를 여섯 이상 소환해야 합니다. 레벨 업하면 손에 무작위 특별 간식 1장을 생성합니다. ",
    },
    tactics: [
      [
        "첫 손패",
        "초반 후보는 외로운 포로 / 뾰로통한 포로 / 포로 이야기입니다. 선공이면 먼저 낼 유닛을, 후공이면 첫 공격을 막을 수단을 남기세요.",
      ],
      ["모험 중 선택", "유일한 키워드를 가진 포로는 교환에 쓰지 마세요."],
    ],
    growth: [
      [
        "첫 목표 / 2성 국왕 폐하를 위하여!",
        "시작 마나가 늘면 외로운 포로 등 초반 카드를 더 일찍 쓸 수 있습니다.",
      ],
      [
        "3성 / 협동의 힘 II",
        "강화되는 효과 / 라운드 시작: 아군이 보유한 키워드가 4개 이상이면 모든 아군에게 +2|+2를 부여합니다. ",
      ],
    ],
    builds: [
      {
        title: "부흐루의 영혼 / 칠흑의 방패",
        condition: "6성 / 유물 슬롯 3개",
        slots: ["R0079", "R0114", "R0123"],
        tip: "비용이 1인 포로에게 키워드를 붙이고 포로 왕을 제거 주문에서 지키세요.",
      },
      {
        title: "왕가의 간식 / 부흐루의 영혼",
        condition: "유물 슬롯 3개",
        slots: ["R0151", "R0079", "R0048"],
        tip: "포로를 충분히 펼친 뒤 간식 주문을 복제해 전체를 강화하세요.",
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
      url: "https://dd.b.pvp.net/7_12_0/set7b/ko_kr/data/set7b-ko_kr.json",
    },
  },
);
