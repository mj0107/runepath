import { edition } from "../edition";
import wiki from "@/content/sources/wiki/caitlyn.json";
import relicGuide from "@/content/sources/runeterra-relics/caitlyn.json";
import regional from "@/content/sources/dcinside/680510.json";

export default edition(
  {
    revision: { version: "1.0.0", patch: "7.12", reviewedAt: "2026-12-17" },
    overview: {
      headline: "상대가 카드를 뽑기 전에 섬광탄 함정을 심으세요",
      intro:
        "케이틀린의 타격으로 함정을 계속 심은 뒤, 상대가 카드를 뽑게 유도해 적 전열을 정리하세요.",
      win: "레벨 업 조건 / 함정 다섯 개 이상을 발동시켜야 합니다.",
    },
    tactics: [
      [
        "첫 손패",
        "초반 후보는 섬광탄 장사꾼 / 잠복 집행관 / 고급 정보입니다. 선공이면 먼저 낼 유닛을, 후공이면 첫 공격을 막을 수단을 남기세요.",
      ],
      [
        "모험 중 선택",
        "적 필드가 비어 있을 때 함정이 터지면 피해가 낭비되니, 상대를 강제로 뽑게 하는 카드는 아껴 두세요.",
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
        tip: "숨겨진 고서로 주문 마나를 확보하고, 함정을 먼저 심은 뒤 상대가 카드를 뽑도록 유도하세요.",
      },
      {
        title: "대장군의 대책 / 추적자의 검",
        condition: "유물 슬롯 3개",
        slots: ["R0020", "R0040", "R0007"],
        tip: "추적자의 검 소환 타격으로 함정을 먼저 심고, 대장군의 대책으로 얻는 챔피언 주문으로 다음 타격을 이어 가세요.",
      },
    ],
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
