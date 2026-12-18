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
      win: "레벨 업 조건 / 다른 신규 포로를 여섯 이상 소환해야 합니다. 레벨 업하면 손에 무작위 특별 간식 1장을 생성합니다.",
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
        "강화되는 효과 / 라운드 시작: 아군이 보유한 키워드가 4개 이상이면 모든 아군에게 +2|+2를 부여합니다.",
      ],
    ],
    builds: [
      {
        title: "부흐루의 영혼 / 칠흑의 방패",
        condition: "6성 / 유물 슬롯 3개",
        slots: ["R0079", "R0114", "R0123"],
        tip: "부흐루의 영혼으로 비용 1 포로들에게 압도·선제공격·분노를 주고, 칠흑의 방패 주문 방어막으로 포로 왕이 제거기에 끊기지 않게 지키세요.",
      },
      {
        title: "왕가의 간식 / 부흐루의 영혼",
        condition: "유물 슬롯 3개",
        slots: ["R0151", "R0079", "R0048"],
        tip: "전장에 포로를 여럿 펼쳐 왕가의 간식으로 포로 왕을 싸게 내고, 마나 보석 6개 이후 화학공학 복제기로 포로 간식을 두 번 써서 전체를 키우세요.",
      },
    ],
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
