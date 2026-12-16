import { edition } from "../edition";
import wiki from "@/content/sources/wiki/gnar.json";
import relicGuide from "@/content/sources/runeterra-relics/gnar.json";
import regional from "@/content/sources/dcinside/652163.json";

export default edition(
  {
    revision: { version: "1.0.0", patch: "7.12", reviewedAt: "2026-12-17" },
    overview: {
      headline: "수비 라운드에도 넥서스를 노리세요",
      intro:
        "직접 피해를 남겨 라운드 종료 시 변신과 여파 효과를 함께 준비하세요.",
      win: "레벨 업 조건 / 라운드 종료: 이 라운드에 적 넥서스에 피해를 입혀야 합니다.",
    },
    tactics: [
      [
        "첫 손패",
        "초반 후보는 원시 포로 / 조그마한 도마뱀 / 탐침용 막대기입니다. 선공이면 먼저 낼 유닛을, 후공이면 첫 공격을 막을 수단을 남기세요.",
      ],
      [
        "모험 중 선택",
        "모든 피해를 한 번에 쓰면 다음 라운드에 여파를 이어 가기 어렵습니다.",
      ],
    ],
    growth: [
      [
        "첫 목표 / 2성 내면의 맹수",
        "시작 마나가 늘면 원시 포로 등 초반 카드를 더 일찍 쓸 수 있습니다.",
      ],
      [
        "3성 / 격분 II",
        "강화되는 효과 / 라운드 종료: 내가 이 라운드에 적 넥서스에 피해를 입혔으면 아군 유닛들에게 여파 효과 2를 부여합니다.",
      ],
    ],
    builds: [
      {
        title: "스웨인의 까마귀 군대 / 장전된 화약",
        condition: "유물 슬롯 3개",
        slots: ["R0104", "R0065", "R0130"],
        tip: "시작 피해로 약탈 조건을 먼저 채우고 할인된 나르로 공격하세요.",
      },
      {
        title: "대장군의 대책 / 대천사의 지팡이",
        condition: "유물 슬롯 3개",
        slots: ["R0020", "R0013", "R0008"],
        tip: "주문 마나로 생성한 주문을 쓰고 다시 받기는 저비용 피해 능력에 쓰세요.",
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
