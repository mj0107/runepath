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
      win: "레벨 업 조건 / 이 유닛이 한 번의 타격으로 피해를 10 이상 입혀야 합니다.",
    },
    tactics: [
      [
        "첫 손패",
        "초반 후보는 바카이 사신 / 태양 원판 수호병 / 탈진입니다. 선공이면 먼저 낼 유닛을, 후공이면 첫 공격을 막을 수단을 남기세요.",
      ],
      [
        "모험 중 선택",
        "탈진 등으로 적 공격력을 낮춰 일방적인 교전을 만들고, 첫 손패에 비싼 나서스만 잡히면 교체하세요.",
      ],
    ],
    growth: [
      [
        "첫 목표 / 2성 슈리마 보전",
        "시작 마나가 늘면 바카이 사신 등 초반 카드를 더 일찍 쓸 수 있습니다.",
      ],
      [
        "3성 / 초월체의 축복 II",
        "강화되는 효과 / 라운드 종료: 이 라운드에 살해한 유닛 하나당 최강인 아군에게 +2|+2를 부여합니다. 유닛을 여덟 이상 살해했으면 태양 원판을 복원합니다.",
      ],
    ],
    builds: [
      {
        title: "그림자의 사도 / 환술사의 문장",
        condition: "유물 슬롯 3개",
        slots: ["R0060", "R0011", "R0011"],
        tip: "전장에 아군이 많을 때 그림자의 사도로 나서스를 저렴하게 내고, 소환 피해로 아군이 정리되며 레벨 업하면 환술사의 문장 두 개로 비용 0 챔피언 주문을 두 장 챙기세요.",
      },
      {
        title: "추적자의 검 / 추적자의 검",
        condition: "유물 슬롯 3개",
        slots: ["R0040", "R0040", "R0020"],
        tip: "추적자의 검 두 개로 적을 처치할 수 있을 때 나서스를 내면, 소환 즉시 살해 스택과 능력치를 쌓아 바로 10피해 레벨 업까지 이어집니다.",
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
