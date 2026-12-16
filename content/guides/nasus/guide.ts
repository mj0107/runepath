import { edition } from "../edition";
import wiki from "@/content/sources/wiki/nasus.json";
import relicGuide from "@/content/sources/runeterra-relics/nasus.json";
import regional from "@/content/sources/dcinside/680513.json";

export default edition(
  {
    revision: { version: "1.0.0", patch: "7.12", reviewedAt: "2026-12-17" },
    overview: {
      headline: "작은 유닛부터 직접 처치하세요",
      intro:
        "살해 횟수를 쌓고 커진 나서스로 타격하세요. 상대가 스스로 희생한 유닛은 내 살해에 포함되지 않습니다.",
      win: "레벨 업 조건 / 이 유닛이 한 번의 타격으로 피해를10 이상 입혀야 합니다.",
    },
    tactics: [
      [
        "첫 손패",
        "초반 후보는 바카이 사신 / 태양 원판 수호병 / 탈진입니다. 선공이면 먼저 낼 유닛을, 후공이면 첫 공격을 막을 수단을 남기세요.",
      ],
      [
        "모험 중 선택",
        "공격력 감소로 일방적인 교환을 만들고 비싼 나서스만 남는 손패는 교체하세요.",
      ],
    ],
    growth: [
      [
        "첫 목표 / 2성 슈리마 보전",
        "시작 마나가 늘면 바카이 사신 등 초반 카드를 더 일찍 쓸 수 있습니다.",
      ],
      [
        "3성 / 초월체의 축복 II",
        "강화되는 효과 / 라운드 종료: 이 라운드에 살해한 유닛 하나당 최강인 아군에게 +2|+2를 부여합니다. 유닛을 여덟 이상 살해했으면 태양 원판을 복원합니다. ",
      ],
    ],
    builds: [
      {
        title: "그림자의 사도 / 환술사의 문장",
        condition: "유물 슬롯 3개",
        slots: ["R0060", "R0011", "R0011"],
        tip: "아군이 여럿일 때 소환 비용을 줄이고 레벨 업 전에 복제할 자리를 비우세요.",
      },
      {
        title: "추적자의 검 / 추적자의 검",
        condition: "유물 슬롯 3개",
        slots: ["R0040", "R0040", "R0020"],
        tip: "두 번의 타격으로 처치할 적이 있을 때 소환해 다음 타격의 위력도 높이세요.",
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
      url: "https://dd.b.pvp.net/7_12_0/set4/ko_kr/data/set4-ko_kr.json",
    },
  },
);
