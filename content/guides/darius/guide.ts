import { edition } from "../edition";
import wiki from "@/content/sources/wiki/darius.json";
import relicGuide from "@/content/sources/runeterra-relics/darius.json";
import regional from "@/content/sources/dcinside/680508.json";

export default edition(
  {
    revision: { version: "1.0.0", patch: "7.12", reviewedAt: "2026-12-17" },
    overview: {
      headline: "첫 소환에 압도를 실으세요",
      intro:
        "공격력이 높은 아군을 먼저 내고 공격력 합계를 맞춰 추가 공격을 노리세요.",
      win: "레벨 업 조건 / 소환된 상태에서 적 넥서스의 체력이 시작 시 체력의 절반 이하여야 합니다.",
    },
    tactics: [
      [
        "첫 손패",
        "초반 후보는 사랑스러운 포로 / 진홍회 신봉자 / 죽음의 손길입니다. 선공이면 먼저 낼 유닛을, 후공이면 첫 공격을 막을 수단을 남기세요.",
      ],
      [
        "모험 중 선택",
        "공격력이 오른 아군을 수비에 써서 잃으면, 다리우스의 2성 결집 조건(공격력 합계)을 맞추기 어려워집니다.",
      ],
    ],
    growth: [
      [
        "첫 목표 / 2성 경로 개척",
        "시작 마나가 늘면 사랑스러운 포로 등 초반 카드를 더 일찍 쓸 수 있습니다.",
      ],
      [
        "3성 / 녹서스의 힘 II",
        "강화되는 효과 / 라운드마다 처음으로 아군을 사용하면 해당 아군에게 +4|+0 및 압도 효과를 부여합니다.",
      ],
    ],
    builds: [
      {
        title: "별벼림 건틀릿 / 사기 주사위",
        condition: "유물 슬롯 3개",
        slots: ["R0082", "R0115", "R0146"],
        tip: "시작 마나로 공격수를 늘리고 다시 받기로 공격력 강화 능력을 찾으세요.",
      },
      {
        title: "장전된 화약 / 천벌자리의 보물",
        condition: "유물 슬롯 3개",
        slots: ["R0065", "R0012", "R0066"],
        tip: "초반에 저비용 유닛으로 공격력 합계를 채워 결집하고, 약탈 할인으로 다리우스를 일찍 내세요.",
      },
    ],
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
