import { edition } from "../edition";
import wiki from "@/content/sources/wiki/kaisa.json";
import relicGuide from "@/content/sources/runeterra-relics/kaisa.json";
import regional from "@/content/sources/dcinside/680513.json";

export default edition(
  {
    revision: { version: "1.0.0", patch: "7.12", reviewedAt: "2026-12-17" },
    overview: {
      headline: "서로 다른 키워드를 모으세요",
      intro:
        "카이사에게 없는 능력을 지닌 아군을 골라 두 번째 피부로 옮기고 공격하세요.",
      win: "레벨 업 조건 / 진화해야 합니다. ",
    },
    tactics: [
      [
        "첫 손패",
        "초반 후보는 공허충 / 야망에 찬 점복술사 / 탈진입니다. 선공이면 먼저 낼 유닛을, 후공이면 첫 공격을 막을 수단을 남기세요.",
      ],
      [
        "모험 중 선택",
        "같은 키워드가 겹치면 진화가 늦어집니다. 보상에서 빈 종류를 채우세요.",
      ],
    ],
    growth: [
      [
        "첫 목표 / 2성 공허의 손길",
        "시작 마나가 늘면 공허충 등 초반 카드를 더 일찍 쓸 수 있습니다.",
      ],
      [
        "3성 / 사냥감에서 포식자로 II",
        "강화되는 효과 / 라운드 시작: 최강인 아군에게 무작위 이로운 키워드를 부여합니다.",
      ],
    ],
    builds: [
      {
        title: "완성형 마공학 핵 / 완전한 채비",
        condition: "6성 / 유물 슬롯 3개",
        slots: ["R0125", "R0089", "R0150"],
        tip: "첫 라운드에 낼 수 있는 지원 챔피언에게 아이템을 모으고, 두 번째 피부로 키워드를 전달하세요.",
      },
      {
        title: "루덴의 폭풍 / 루덴의 폭풍",
        condition: "6성 이전 / 유물 슬롯 3개",
        slots: ["R0017", "R0017", "R0089"],
        tip: "공격 스킬의 타격 수를 늘린 뒤 루덴 두 개로 각 피해를 키우세요.",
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
      url: "https://dd.b.pvp.net/7_12_0/set6/ko_kr/data/set6-ko_kr.json",
    },
  },
);
