import { edition } from "../edition";
import wiki from "@/content/sources/wiki/lee-sin.json";
import relicGuide from "@/content/sources/runeterra-relics/lee-sin.json";
import regional from "@/content/sources/dcinside/680509.json";

export default edition(
  {
    revision: { version: "1.0.0", patch: "7.12", reviewedAt: "2026-12-17" },
    overview: {
      headline: "두 번째 주문을 발차기에 맞추세요",
      intro:
        "도전자와 보호막을 순서대로 얻고 압도로 발차기 이후의 공격까지 연결하세요.",
      win: "레벨 업 조건 / 주문을 8번 이상 사용해야 합니다. ",
    },
    tactics: [
      [
        "첫 손패",
        "초반 후보는 영감을 주는 스승 / 녹색숲 파수꾼 / 음파입니다. 선공이면 먼저 낼 유닛을, 후공이면 첫 공격을 막을 수단을 남기세요.",
      ],
      [
        "모험 중 선택",
        "다른 유닛이 최강이면 공격력 강화가 리 신에게 가지 않습니다.",
      ],
    ],
    growth: [
      [
        "첫 목표 / 2성 감각을 넓히시오",
        "시작 마나가 늘면 영감을 주는 스승 등 초반 카드를 더 일찍 쓸 수 있습니다.",
      ],
      [
        "3성 / 용의 영혼 II",
        "강화되는 효과 / 한 라운드에 두 번째 주문을 사용하면 이 라운드에 최강인 아군에게 +8|+8을 일시 부여합니다.",
      ],
    ],
    builds: [
      {
        title: "완성형 마공학 핵 / 화학공학 복제기",
        condition: "유물 슬롯 3개",
        slots: ["R0125", "R0048", "R0002"],
        tip: "복제할 강화 주문을 남기고 공격 전에 압도를 확인하세요.",
      },
      {
        title: "별벼림 건틀릿 / 트롤 왕의 둔기",
        condition: "유물 슬롯 3개",
        slots: ["R0082", "R0002", "R0125"],
        tip: "시작 마나를 전개에 쓰되 리 신을 지킬 주문 두 장을 남기세요.",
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
      url: "https://dd.b.pvp.net/7_12_0/set2/ko_kr/data/set2-ko_kr.json",
    },
  },
);
