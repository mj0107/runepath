import { edition } from "../edition";
import wiki from "@/content/sources/wiki/caitlyn.json";
import relicGuide from "@/content/sources/runeterra-relics/caitlyn.json";
import regional from "@/content/sources/dcinside/680510.json";

export default edition(
  {
    revision: { version: "1.0.0", patch: "7.12", reviewedAt: "2026-12-17" },
    overview: {
      headline: "상대가 뽑기 전에 섬광 폭탄을 심으세요",
      intro:
        "케이틀린의 선제공격 타격을 반복한 뒤 상대가 뽑게 해 적 전열을 정리하세요.",
      win: "레벨 업 조건 / 함정 다섯 개 이상을 발동시켜야 합니다. ",
    },
    tactics: [
      [
        "첫 손패",
        "초반 후보는 섬광탄 장사꾼 / 잠복 집행관 / 고급 정보입니다. 선공이면 먼저 낼 유닛을, 후공이면 첫 공격을 막을 수단을 남기세요.",
      ],
      [
        "모험 중 선택",
        "폭탄이 터질 때 적이 없으면 피해가 낭비되니 강제 뽑기를 아끼세요.",
      ],
    ],
    growth: [
      [
        "첫 목표 / 2성 수사 진행",
        "시작 마나가 늘면 섬광탄 장사꾼 등 초반 카드를 더 일찍 쓸 수 있습니다.",
      ],
      [
        "3성 / 함정 발동 II",
        "강화되는 효과 / 내 함정이 세 배의 피해를 입힙니다.",
      ],
    ],
    builds: [
      {
        title: "마법공학 소총 / 무해한 허수아비",
        condition: "유물 슬롯 3개",
        slots: ["R0107", "R0121", "R0113"],
        tip: "함정을 먼저 심고 남겨 둔 주문 마나로 상대 뽑기를 유도하세요.",
      },
      {
        title: "대장군의 대책 / 추적자의 검",
        condition: "유물 슬롯 3개",
        slots: ["R0020", "R0040", "R0007"],
        tip: "소환 타격으로 폭탄을 넣고 챔피언 주문으로 다음 타격을 준비하세요.",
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
      url: "https://dd.b.pvp.net/7_12_0/set5/ko_kr/data/set5-ko_kr.json",
    },
  },
);
