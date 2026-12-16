import { edition } from "../edition";
import wiki from "@/content/sources/wiki/veigar.json";
import relicGuide from "@/content/sources/runeterra-relics/veigar.json";
import regional from "@/content/sources/dcinside/652163.json";

export default edition(
  {
    revision: { version: "1.0.0", patch: "7.12", reviewedAt: "2026-12-17" },
    overview: {
      headline: "어둠을 키워 넥서스를 노리세요",
      intro:
        "초반에는 어둠으로 공격수를 자르고 베이가가 레벨 업하면 남은 피해를 넥서스에 집중하세요.",
      win: "레벨 업 조건 / 내가 어둠으로 피해를 12 이상입혀야 합니다. ",
    },
    tactics: [
      [
        "첫 손패",
        "초반 후보는 문어수달 / 어둠전구 시종 / 탐침용 막대기입니다. 선공이면 먼저 낼 유닛을, 후공이면 첫 공격을 막을 수단을 남기세요.",
      ],
      ["모험 중 선택", "어둠이 생성될 손패 공간을 한 칸 비우세요."],
    ],
    growth: [
      [
        "첫 목표 / 2성 전지전능!",
        "시작 마나가 늘면 문어수달 등 초반 카드를 더 일찍 쓸 수 있습니다.",
      ],
      [
        "3성 / 나는 악이다! II",
        "강화되는 효과 / 라운드 시작: 손에 비용이 0인 어둠 1장을 생성합니다.",
      ],
    ],
    builds: [
      {
        title: "얼음 무덤 / 화학공학 복제기",
        condition: "유물 슬롯 3개",
        slots: ["R0109", "R0048", "R0007"],
        tip: "베이가가 살아 있는 라운드를 늘리고 복제 가능한 시점에 어둠을 쓰세요.",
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
