import { edition } from "../edition";
import wiki from "@/content/sources/wiki/tahm-kench.json";
import relicGuide from "@/content/sources/runeterra-relics/tahm-kench.json";
import regional from "@/content/sources/dcinside/680511.json";

export default edition(
  {
    revision: { version: "1.0.0", patch: "7.12", reviewedAt: "2026-12-17" },
    overview: {
      headline: "먹어도 살아남을 적부터 고르세요",
      intro:
        "탐 켄치의 남은 체력과 적 공격력을 비교하고 작은 적부터 포획해 능력치를 올리세요.",
      win: "레벨 업 조건 / 이 유닛이 유닛을 셋 이상 구속해야 합니다. 레벨 업하면 이 유닛이 구속한 적을 소멸시키고 아군은 해방합니다.",
    },
    tactics: [
      [
        "첫 손패",
        "초반 후보는 전갈 영감 / 복스토푸스 / 체력 물약입니다. 선공이면 먼저 낼 유닛을, 후공이면 첫 공격을 막을 수단을 남기세요.",
      ],
      [
        "모험 중 선택",
        "포획에 대응해 적이 강화될 수 있으니 회복이나 방어 주문을 남기세요.",
      ],
    ],
    growth: [
      [
        "첫 목표 / 2성 장기 계약",
        "시작 마나가 늘면 전갈 영감 등 초반 카드를 더 일찍 쓸 수 있습니다.",
      ],
      [
        "3성 / 형벌 애호가 II",
        "강화되는 효과 / 아군이 피해를 버티고 생존하면 해당 아군에게 +2|+2를 부여합니다.",
      ],
    ],
    builds: [
      {
        title: "감시자의 판금 / 잔인한 실험",
        condition: "유물 슬롯 3개",
        slots: ["R0159", "R0122", "R0058"],
        tip: "피해를 견디며 성장할 때까지 약한 공격을 여러 번 받아 주세요.",
      },
      {
        title: "별벼림 건틀릿 / 바위의 위력",
        condition: "유물 슬롯 3개",
        slots: ["R0082", "R0091", "R0006"],
        tip: "재생으로 체력을 되찾을 수 있게 한 라운드에 무리해서 삼키지 마세요.",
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
      url: "https://dd.b.pvp.net/7_12_0/set3/ko_kr/data/set3-ko_kr.json",
    },
  },
);
