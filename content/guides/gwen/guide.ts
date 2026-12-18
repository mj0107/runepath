import { edition } from "../edition";
import wiki from "@/content/sources/wiki/gwen.json";
import relicGuide from "@/content/sources/runeterra-relics/gwen.json";
import regional from "@/content/sources/dcinside/652162.json";

export default edition(
  {
    revision: { version: "1.0.0", patch: "7.12", reviewedAt: "2026-12-17" },
    overview: {
      headline: "그웬을 두 번째에 놓으세요",
      intro:
        "그웬을 두 번째 자리에 두면 첫 공격자가 신성 보너스를 받고 그웬도 같은 공격력 보너스를 함께 얻습니다. 공격 스킬의 흡수로 잃은 체력도 되찾을 수 있습니다.",
      win: "레벨 업 조건 / 이 유닛이 피해를 10 이상 입혀야 합니다.",
    },
    tactics: [
      [
        "첫 손패",
        "초반 후보는 활기찬 주최자 / 유령 집사 / 묘목 던지기입니다. 선공이면 먼저 낼 유닛을, 후공이면 첫 공격을 막을 수단을 남기세요.",
      ],
      [
        "모험 중 선택",
        "신성 유닛은 적극적으로 교환하되 그웬과 함께 공격할 한 자리는 남기세요.",
      ],
    ],
    growth: [
      [
        "첫 목표 / 2성 바느질",
        "시작 마나가 늘면 활기찬 주최자 등 초반 카드를 더 일찍 쓸 수 있습니다.",
      ],
      [
        "3성 / 노랫가락 II",
        "강화되는 효과 / 라운드 시작: 유령 악단 하나를 소환합니다.",
      ],
    ],
    builds: [
      {
        title: "그림자의 사도 / 돌풍",
        condition: "6성 / 유물 슬롯 3개",
        slots: ["R0060", "R0050", "R0017"],
        tip: "그림자의 사도로 비용을 줄일 때 신성 유닛을 희생해 스택을 쌓고, 돌풍의 정찰과 루덴의 폭풍으로 그웬의 흡수 피해를 늘리세요.",
      },
      {
        title: "추적자의 검 / 루덴의 폭풍",
        condition: "유물 슬롯 3개",
        slots: ["R0040", "R0017", "R0001"],
        tip: "추적자의 검 소환 타격으로 레벨 업을 앞당긴 뒤, 크라운가드 유산 결집 공격으로 한 번 더 흡수하세요.",
      },
    ],
  },
  {
    wiki,
    relicGuide,
    regional,
    cardSet: {
      title: "Data Dragon 카드",
      url: "https://dd.b.pvp.net/7_12_0/set6/ko_kr/data/set6-ko_kr.json",
    },
  },
);
