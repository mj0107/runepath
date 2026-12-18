import { edition } from "../edition";
import wiki from "@/content/sources/wiki/taliyah.json";
import relicGuide from "@/content/sources/runeterra-relics/taliyah.json";
import regional from "@/content/sources/dcinside/680513.json";

export default edition(
  {
    revision: { version: "1.0.0", patch: "7.12", reviewedAt: "2026-12-17" },
    overview: {
      headline: "초읽기가 끝나기 전에 복사하세요",
      intro:
        "탈리야로 완성 직전의 명소를 복제하고 깨어난 유닛과 함께 공격하세요.",
      win: "레벨 업 조건 / 명소를 다섯 개 이상 소환해야 합니다.",
    },
    tactics: [
      [
        "첫 손패",
        "초반 후보는 태엽 장치 관리자 / 바위타기 명수 / 상상의 가능성입니다. 선공이면 먼저 낼 유닛을, 후공이면 첫 공격을 막을 수단을 남기세요.",
      ],
      ["모험 중 선택", "명소를 복제할 빈자리가 없으면 먼저 아군을 교환하세요."],
    ],
    growth: [
      [
        "첫 목표 / 2성 재생한 돌",
        "시작 마나가 늘면 태엽 장치 관리자 등 초반 카드를 더 일찍 쓸 수 있습니다.",
      ],
      [
        "3성 / 바위곰아, 좋은 아침 II",
        "강화되는 효과 / 게임 시작: 잠든 바위곰 하나를 소환합니다. 모든 아군이 +1|+1과 압도 효과를 가집니다.",
      ],
    ],
    builds: [
      {
        title: "얼음 무덤 / 루덴의 폭풍",
        condition: "유물 슬롯 3개",
        slots: ["R0109", "R0017", "R0017"],
        tip: "얼음 무덤으로 탈리야 둘을 띄운 뒤 레벨 업해 공격하면, 바위 엮기 연속 투사체마다 루덴의 폭풍 두 개의 추가 피해가 모두 들어갑니다.",
      },
      {
        title: "얼음 무덤 / 장전된 화약",
        condition: "유물 슬롯 3개",
        slots: ["R0109", "R0065", "R0104"],
        tip: "스웨인의 까마귀 군대 시작 피해(약탈)로 탈리야 비용을 줄여 일찍 내고, 얼음 무덤이나 잠든 명소가 터지기 전에 바로 복제하세요.",
      },
    ],
  },
  {
    wiki,
    relicGuide,
    regional,
    cardSet: {
      title: "Data Dragon 카드",
      url: "https://dd.b.pvp.net/7_12_0/set4/ko_kr/data/set4-ko_kr.json",
    },
  },
);
