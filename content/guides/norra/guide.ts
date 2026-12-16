import { edition } from "../edition";
import wiki from "@/content/sources/wiki/norra.json";
import relicGuide from "@/content/sources/runeterra-relics/norra.json";
import regional from "@/content/sources/dcinside/652163.json";

export default edition(
  {
    revision: { version: "1.0.0", patch: "7.12", reviewedAt: "2026-12-17" },
    overview: {
      headline: "차원문이 열릴 자리를 비우세요",
      intro: "노라로 넥서스를 타격한 뒤 카드를 뽑아 생성된 아군을 늘리세요.",
      win: "레벨 업 조건 / 생성된 아군을 6번 이상소환해야 합니다.",
    },
    tactics: [
      [
        "첫 손패",
        "초반 후보는 고물 구성체 / 날뛰는 망원경 / 근접 폭발 버섯입니다. 선공이면 먼저 낼 유닛을, 후공이면 첫 공격을 막을 수단을 남기세요.",
      ],
      ["모험 중 선택", "차원문을 심기 전에 뽑기 카드를 모두 쓰지 마세요."],
    ],
    growth: [
      [
        "첫 목표 / 2성 나랑 놀자",
        "시작 마나가 늘면 고물 구성체 등 초반 카드를 더 일찍 쓸 수 있습니다.",
      ],
      [
        "3성 / 설탕 여섯 스푼",
        "강화되는 효과 / 생성된 아군을 소환하면 해당 아군에게 +3|+1을 부여합니다.",
      ],
    ],
    builds: [
      {
        title: "숨겨진 고서 / 심판의 저울",
        condition: "6성 / 유물 슬롯 3개",
        slots: ["R0113", "R0127", "R0061"],
        tip: "주문 마나를 뽑기에 돌리고 덱에 들어간 노라로 재소환을 준비하세요.",
      },
      {
        title: "형태변환기 / 유령 가위",
        condition: "유물 슬롯 3개",
        slots: ["R0081", "R0092", "R0045"],
        tip: "오른쪽에 복사할 추종자를 두고 흡수할 아군과 공격 순서를 확인하세요.",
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
