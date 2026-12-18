import { edition } from "../edition";
import wiki from "@/content/sources/wiki/tryndamere.json";
import relicGuide from "@/content/sources/runeterra-relics/tryndamere.json";
import regional from "@/content/sources/dcinside/652161.json";

export default edition(
  {
    revision: { version: "1.0.0", patch: "7.12", reviewedAt: "2026-12-17" },
    overview: {
      headline: "출전 명령을 쓸 시점을 고르세요",
      intro:
        "대형 아군으로 교환을 강요하고 트린다미어의 첫 사망이 레벨 업으로 이어지게 하세요.",
      win: "레벨 업 조건 / 사망 위기에 처하면 죽는 대신 레벨 업합니다.",
    },
    tactics: [
      [
        "첫 손패",
        "초반 후보는 뾰로통한 포로 / 야둘스크 설견 / 강철의 영약입니다. 선공이면 먼저 낼 유닛을, 후공이면 첫 공격을 막을 수단을 남기세요.",
      ],
      [
        "모험 중 선택",
        "침묵이나 소멸을 맞으면 죽으면서 레벨 업하는 효과가 막히니 상대 주문을 조심하세요.",
      ],
    ],
    growth: [
      [
        "첫 목표 / 2성 피의 갈망",
        "시작 마나가 늘면 뾰로통한 포로 등 초반 카드를 더 일찍 쓸 수 있습니다.",
      ],
      [
        "3성 / 대장군의 맹세 II",
        "강화되는 효과 / 라운드 시작: 손에 출전 명령 1장을 생성합니다. 이미 보유 중이면 비용을 2 감소시킵니다.",
      ],
    ],
    builds: [
      {
        title: "메아리치는 영혼 / 차원문 친구들",
        condition: "6성 / 유물 슬롯 3개",
        slots: ["R0061", "R0066", "R0050"],
        tip: "차원문 친구들로 대형 아군을 보태며 버티고, 돌풍의 정찰을 단 트린다미어로 공격하면서 3성 출전 명령으로 덱의 유닛을 바로 소환하세요.",
      },
      {
        title: "화학공학 복제기 / 카멜레온의 목걸이",
        condition: "3성 / 유물 슬롯 3개",
        slots: ["R0048", "R0028", "R0037"],
        tip: "카멜레온의 목걸이로 덱에 트린다미어 비중을 높이고, 마나 보석 6개 이후 화학공학 복제기로 용맹의 찬가(배가된 용기)를 두 번 써서 공격력을 폭발적으로 키우세요.",
      },
    ],
  },
  {
    wiki,
    relicGuide,
    regional,
    cardSet: {
      title: "Data Dragon 카드",
      url: "https://dd.b.pvp.net/7_12_0/set1/ko_kr/data/set1-ko_kr.json",
    },
  },
);
