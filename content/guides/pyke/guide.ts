import { edition } from "../edition";
import wiki from "@/content/sources/wiki/pyke.json";
import relicGuide from "@/content/sources/runeterra-relics/pyke.json";
import regional from "@/content/sources/dcinside/680511.json";

export default edition(
  {
    revision: { version: "1.0.0", patch: "7.12", reviewedAt: "2026-12-17" },
    overview: {
      headline: "첫 공격 전에 덱 위를 확인하세요",
      intro:
        "예언으로 잠복 카드를 위에 놓고 매 라운드 공격해 파이크의 공격력을 키우세요.",
      win: "레벨 업 조건 / 아군 파이크가 피해를 15 이상입혀야 합니다. ",
    },
    tactics: [
      [
        "첫 손패",
        "초반 후보는 새끼상어 / 붉은지느러미 망치주둥이 / 피 묻은 미끼입니다. 선공이면 먼저 낼 유닛을, 후공이면 첫 공격을 막을 수단을 남기세요.",
      ],
      [
        "모험 중 선택",
        "잠복이 없는 카드를 많이 집으면 첫 공격에서 성장이 끊기기 쉽습니다.",
      ],
    ],
    growth: [
      [
        "첫 목표 / 2성 유령의 물건",
        "시작 마나가 늘면 새끼상어 등 초반 카드를 더 일찍 쓸 수 있습니다.",
      ],
      [
        "3성 / 심연의 힘 II",
        "강화되는 효과 / 잠복이 추가로 +1|+1을 부여합니다.",
      ],
    ],
    builds: [
      {
        title: "내면의 야수 / 속임수 덱",
        condition: "6성 / 유물 슬롯 3개",
        slots: ["R0080", "R0116", "R0114"],
        tip: "뽑기가 끝난 다음 덱 위를 맞추고 압도로 피해를 넘기세요.",
      },
      {
        title: "사악한 수확 / 공허 태생 껍질",
        condition: "유물 슬롯 3개",
        slots: ["R0090", "R0049", "R0040"],
        tip: "소환 타격으로 처치할 수 있는 적을 남겨 연속 처치를 시작하세요.",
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
