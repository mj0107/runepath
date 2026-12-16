import { edition } from "../edition";
import wiki from "@/content/sources/wiki/master-yi.json";
import relicGuide from "@/content/sources/runeterra-relics/master-yi.json";
import regional from "@/content/sources/dcinside/680509.json";

export default edition(
  {
    revision: { version: "1.0.0", patch: "7.12", reviewedAt: "2026-12-17" },
    overview: {
      headline: "강화 주문을 공격 직전까지 아끼세요",
      intro:
        "일회용이 아닌 주문으로 양면의 규율을 만들고 선제공격 피해를 높이세요.",
      win: "레벨 업 조건 / 아군 마스터 이가 피해를 12 이상 입혀야 합니다. ",
    },
    tactics: [
      [
        "첫 손패",
        "초반 후보는 바스타야 제자 / 도란의 제자 / 돌진입니다. 선공이면 먼저 낼 유닛을, 후공이면 첫 공격을 막을 수단을 남기세요.",
      ],
      [
        "모험 중 선택",
        "상대의 제거 주문이 남았다면 체력 강화 선택지도 열어 두세요.",
      ],
    ],
    growth: [
      [
        "첫 목표 / 2성 에마이",
        "시작 마나가 늘면 바스타야 제자 등 초반 카드를 더 일찍 쓸 수 있습니다.",
      ],
      [
        "3성 / 정신과 육체 II",
        "강화되는 효과 / 일회용이 아닌 주문이나 스킬을 사용하면 손에 비용이 1인 일회용 양면의 규율 1장을 생성합니다.라운드 시작: 흐름: 아군 모두에게 +1|+1을 부여합니다.",
      ],
    ],
    builds: [
      {
        title: "별에게 선택받은 자 / 메아리치는 영혼",
        condition: "유물 슬롯 3개",
        slots: ["R0058", "R0061", "R0085"],
        tip: "한 유닛에 공격력을 모아 한 번에 레벨 업을 노리세요.",
      },
      {
        title: "이글거리는 광휘 / 비밀 기술",
        condition: "유물 슬롯 3개",
        slots: ["R0123", "R0085", "R0058"],
        tip: "다른 공격수를 먼저 키워 마스터 이가 제거돼도 공격을 이어 가세요.",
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
      url: "https://dd.b.pvp.net/7_12_0/set6cde/ko_kr/data/set6cde-ko_kr.json",
    },
  },
);
