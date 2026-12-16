import { edition } from "../edition";
import wiki from "@/content/sources/wiki/azir.json";
import relicGuide from "@/content/sources/runeterra-relics/azir.json";

export default edition(
  {
    revision: { version: "1.0.0", patch: "7.12", reviewedAt: "2026-12-17" },
    overview: {
      headline: "모래 병사가 나올 자리를 남기세요",
      intro:
        "명소와 작은 유닛으로 소환 횟수를 쌓고 여러 번 공격해 모래 병사를 불러내세요.",
      win: "레벨 업 조건 / 아군 또는 명소를 열둘 이상소환해야 합니다. ",
    },
    tactics: [
      [
        "첫 손패",
        "초반 후보는 모래 언덕 파수꾼 / 바위타기 명수 / 모래늪입니다. 선공이면 먼저 낼 유닛을, 후공이면 첫 공격을 막을 수단을 남기세요.",
      ],
      [
        "모험 중 선택",
        "태양 원판이 있는 상태에서 전장을 추종자로 가득 채우지 마세요.",
      ],
    ],
    growth: [
      [
        "첫 목표 / 2성 황제의 맹공",
        "시작 마나가 늘면 모래 언덕 파수꾼 등 초반 카드를 더 일찍 쓸 수 있습니다.",
      ],
      [
        "3성 / 사막의 영광 II",
        "강화되는 효과 / 게임 시작: 매몰된 태양 원판 하나를 소환합니다. 유닛 또는 명소를 소환할 때마다 해당 카드를 1라운드만큼 진행시킵니다.태양 원판 복원에 성공하면 마나를 회복합니다.",
      ],
    ],
    builds: [
      {
        title: "수호자의 서약 / 별 보석",
        condition: "유물 슬롯 3개",
        slots: ["R0064", "R0043", "R0043"],
        tip: "아지르를 살려 별 보석으로 다른 챔피언을 저렴하게 내세요.",
      },
      {
        title: "그림자의 사도 / 서큐버스의 낙인",
        condition: "6성 / 유물 슬롯 3개",
        slots: ["R0060", "R0053", "R0001"],
        tip: "첫 공격에서 소환 횟수를 채워 레벨 업 결집으로 병사를 다시 부르세요.",
      },
    ],
    acquisition:
      "조합은 RuneterraRelics에서 골랐습니다. 운영과 육성 순서는 룬길잡이의 편집 판단입니다.",
  },
  {
    wiki,
    relicGuide,
    cardSet: {
      title: "Data Dragon 카드",
      url: "https://dd.b.pvp.net/7_12_0/set4/ko_kr/data/set4-ko_kr.json",
    },
  },
);
