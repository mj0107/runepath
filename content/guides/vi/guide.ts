import { edition } from "../edition";
import wiki from "@/content/sources/wiki/vi.json";
import relicGuide from "@/content/sources/runeterra-relics/vi.json";
import regional from "@/content/sources/dcinside/680510.json";

export default edition(
  {
    revision: { version: "1.0.0", patch: "7.12", reviewedAt: "2026-12-17" },
    overview: {
      headline: "바이를 손에 두고 싼 카드부터 쓰세요",
      intro: "공격력을 키운 뒤 도전자로 약한 적을 끌어내 레벨 업을 노리세요.",
      win: "레벨 업 조건 / 이 유닛이 한 번의 타격으로 피해를10 이상 입혀야 합니다.",
    },
    tactics: [
      [
        "첫 손패",
        "초반 후보는 열정적인 수습생 / 노련한 수사관 / 포로 대포입니다. 선공이면 먼저 낼 유닛을, 후공이면 첫 공격을 막을 수단을 남기세요.",
      ],
      [
        "모험 중 선택",
        "바이를 내기 전에 뽑기를 모두 쓰면 전장의 다른 유닛에 강화가 들어갑니다.",
      ],
    ],
    growth: [
      [
        "첫 목표 / 2성 필트오버의 수호자",
        "시작 마나가 늘면 열정적인 수습생 등 초반 카드를 더 일찍 쓸 수 있습니다.",
      ],
      [
        "3성 / 끈질긴 힘 II",
        "강화되는 효과 / 카드 1장을 뽑으면 최강인 아군에게 +0|+2 및 여파 효과 2를 부여합니다.",
      ],
    ],
    builds: [
      {
        title: "정지 명령 / 관리자의 관문 부수기",
        condition: "6성 / 유물 슬롯 3개",
        slots: ["R0108", "R0038", "R0038"],
        tip: "손에서 공격력을 충분히 키운 뒤 사용해 관문 부수기 피해를 높이세요.",
      },
      {
        title: "이글거리는 광휘 / 바위의 위력",
        condition: "유물 슬롯 3개",
        slots: ["R0123", "R0091", "R0082"],
        tip: "체력 강화가 누적된 아군을 앞세우고 바이는 위험한 적을 끌어내세요.",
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
