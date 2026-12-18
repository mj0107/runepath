import { edition } from "../edition";
import wiki from "@/content/sources/wiki/shyvana.json";
import relicGuide from "@/content/sources/runeterra-relics/shyvana.json";
import regional from "@/content/sources/dcinside/652160.json";

export default edition(
  {
    revision: { version: "1.0.0", patch: "7.12", reviewedAt: "2026-12-17" },
    overview: {
      headline: "용을 낼 때 처치할 적을 남기세요",
      intro: "소환 타격으로 약한 적을 정리하고 분노로 커진 용을 앞세우세요.",
      win: "레벨 업 조건 / 용 아군들이 피해를 16 이상 입혀야 합니다.",
    },
    tactics: [
      [
        "첫 손패",
        "초반 후보는 용의 한 끼 / 용 감시단 장교 / 대결입니다. 선공이면 먼저 낼 유닛을, 후공이면 첫 공격을 막을 수단을 남기세요.",
      ],
      ["모험 중 선택", "가장 약한 적이 보호막을 가졌다면 먼저 벗기세요."],
    ],
    growth: [
      [
        "첫 목표 / 2성 일족의 분노",
        "시작 마나가 늘면 용의 한 끼 등 초반 카드를 더 일찍 쓸 수 있습니다.",
      ],
      [
        "3성 / 용의 숨결 II",
        "강화되는 효과 / 용을 소환하면 해당 유닛이 최약인 적을 타격합니다.",
      ],
    ],
    builds: [
      {
        title: "메아리치는 영혼 / 수호자의 보주",
        condition: "6성 / 유물 슬롯 3개",
        slots: ["R0061", "R0052", "R0052"],
        tip: "메아리치는 영혼으로 덱에 쉬바나를 늘려 반복 소환하면, 수호자의 보주 두 개의 서사급 아이템과 3성 소환 타격이 함께 발동합니다.",
      },
      {
        title: "대장군의 대책 / 추적자의 검",
        condition: "3성 / 유물 슬롯 3개",
        slots: ["R0020", "R0040", "R0001"],
        tip: "추적자의 검 소환 타격만으로 바로 레벨 업할 상황이라면 먼저 공격 토큰을 쓴 뒤 쉬바나를 내서 크라운가드 유산 결집을 아깝지 않게 챙기세요.",
      },
    ],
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
