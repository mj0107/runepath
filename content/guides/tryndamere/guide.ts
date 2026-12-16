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
      win: "레벨 업 조건 / 사망 위기에 처하면죽는 대신 레벨 업합니다.",
    },
    tactics: [
      [
        "첫 손패",
        "초반 후보는 뾰로통한 포로 / 야둘스크 설견 / 강철의 영약입니다. 선공이면 먼저 낼 유닛을, 후공이면 첫 공격을 막을 수단을 남기세요.",
      ],
      [
        "모험 중 선택",
        "침묵과 소멸은 사망을 통한 생존 계획을 무너뜨릴 수 있습니다.",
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
        tip: "추가 아군으로 수비한 뒤 트린다미어의 소환을 공격 기회로 바꾸세요.",
      },
      {
        title: "화학공학 복제기 / 카멜레온의 목걸이",
        condition: "3성 / 유물 슬롯 3개",
        slots: ["R0048", "R0028", "R0037"],
        tip: "트린다미어를 찾을 확률을 높이고 공격력 증가 주문을 복제하세요.",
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
      url: "https://dd.b.pvp.net/7_12_0/set1/ko_kr/data/set1-ko_kr.json",
    },
  },
);
