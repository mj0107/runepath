import { edition } from "../edition";
import wiki from "@/content/sources/wiki/heimerdinger.json";
import relicGuide from "@/content/sources/runeterra-relics/heimerdinger.json";
import regional from "@/content/sources/dcinside/652163.json";

export default edition(
  {
    revision: { version: "1.0.0", patch: "7.12", reviewedAt: "2026-12-17" },
    overview: {
      headline: "포탑을 놓을 자리를 비우세요",
      intro:
        "하이머딩거를 낸 뒤 주문에 마나를 써 포탑을 만들고 강화한 기술 유닛으로 공격하세요.",
      win: "레벨 업 조건 / 소환된 상태에서 공격력 총합 12 이상만큼 아군 공학 유닛을소환해야 합니다. ",
    },
    tactics: [
      [
        "첫 손패",
        "초반 후보는 Mk1: 렌치봇 / 패류학자 / 끝내주는 고물 장치입니다. 선공이면 먼저 낼 유닛을, 후공이면 첫 공격을 막을 수단을 남기세요.",
      ],
      [
        "모험 중 선택",
        "비싼 주문을 쓰기 전에 손패와 전장 공간을 모두 확인하세요.",
      ],
    ],
    growth: [
      [
        "첫 목표 / 2성 진보를 향해",
        "시작 마나가 늘면 Mk1: 렌치봇 등 초반 카드를 더 일찍 쓸 수 있습니다.",
      ],
      [
        "3성 / 과학!!! II",
        "강화되는 효과 / 주문에 6마나 이상을 사용할 때마다 손 및 전장에 있는 아군 공학 유닛이 향상된 업그레이드 목록에서 무작위로 선택된 업그레이드 하나를 얻습니다. ",
      ],
    ],
    builds: [
      {
        title: "방위 예산 / 그림자의 사도",
        condition: "6성 / 유물 슬롯 3개",
        slots: ["R0118", "R0060", "R0046"],
        tip: "작은 아군으로 소환 비용을 낮추고 남은 주문 마나로 첫 포탑을 확보하세요.",
      },
      {
        title: "화학공학 복제기 / 신비로운 유성",
        condition: "유물 슬롯 3개",
        slots: ["R0048", "R0046", "R0045"],
        tip: "주문을 복제하고 오른쪽 포탑을 흡수해 다음 소환 자리를 만드세요.",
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
