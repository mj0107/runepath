import { edition } from "../edition";
import wiki from "@/content/sources/wiki/viego.json";
import relicGuide from "@/content/sources/runeterra-relics/viego.json";
import regional from "@/content/sources/dcinside/652162.json";

export default edition(
  {
    revision: { version: "1.0.0", patch: "7.12", reviewedAt: "2026-12-17" },
    overview: {
      headline: "양쪽 전장에서 처치를 따로 챙기세요",
      intro:
        "아군 희생과 적 처치를 같은 라운드에 준비해 잠식하는 안개를 키우세요.",
      win: "레벨 업 조건 / 소환된 상태에서 사망한 아군의 공격력의 합이 20 이상이어야 합니다.",
    },
    tactics: [
      [
        "첫 손패",
        "초반 후보는 불운한 귀족 / 흐릿한 우상 / 공포의 형체입니다. 선공이면 먼저 낼 유닛을, 후공이면 첫 공격을 막을 수단을 남기세요.",
      ],
      [
        "모험 중 선택",
        "공격력이 오른 안개가 사라지기 전에 비에고를 전장에 내세요.",
      ],
    ],
    growth: [
      [
        "첫 목표 / 2성 안개의 길",
        "시작 마나가 늘면 불운한 귀족 등 초반 카드를 더 일찍 쓸 수 있습니다.",
      ],
      [
        "3성 / 안개 너머로 II",
        "강화되는 효과 / 라운드마다 처음으로 아군을 살해할 때와 적을 살해할 때 각각 잠식하는 안개 하나를 소환합니다.",
      ],
    ],
    builds: [
      {
        title: "별벼림 건틀릿 / 유령 가위",
        condition: "유물 슬롯 3개",
        slots: ["R0082", "R0092", "R0060"],
        tip: "별벼림 건틀릿 시작 마나와 그림자의 사도로 비에고를 일찍 내고, 공격 시 유령 가위로 잠식하는 안개를 복사하면 안개 스택이 한 번 더 오릅니다.",
      },
      {
        title: "타락한 별 조각 / 추적자의 검",
        condition: "3성 / 유물 슬롯 3개",
        slots: ["R0045", "R0040", "R0025"],
        tip: "라운드 끝에 사라질 잠식하는 안개를 비에고 오른쪽에 두고 공격해 타락한 별 조각으로 능력치를 흡수한 뒤, 트롤 왕의 왕관 압도로 넥서스에 피해를 꽂으세요.",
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
