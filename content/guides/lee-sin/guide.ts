import { edition } from "../edition";
import wiki from "@/content/sources/wiki/lee-sin.json";
import relicGuide from "@/content/sources/runeterra-relics/lee-sin.json";
import regional from "@/content/sources/dcinside/680509.json";

export default edition(
  {
    revision: { version: "1.0.0", patch: "7.12", reviewedAt: "2026-12-17" },
    overview: {
      headline: "두 번째 주문 강화를 공격에 맞추세요",
      intro:
        "주문 두 번으로 도전자·보호막과 +8|+8을 몰아준 뒤, 압도 효과로 방어 유닛을 뚫고 적 넥서스까지 피해를 주세요.",
      win: "레벨 업 조건 / 주문을 8번 이상 사용해야 합니다.",
    },
    tactics: [
      [
        "첫 손패",
        "초반 후보는 영감을 주는 스승 / 녹색숲 파수꾼 / 음파입니다. 선공이면 먼저 낼 유닛을, 후공이면 첫 공격을 막을 수단을 남기세요.",
      ],
      [
        "모험 중 선택",
        "필드에 리 신보다 강한 아군이 있으면 3성 +8|+8 강화가 다른 유닛에게 들어가니 주의하세요.",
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
        tip: "마나 보석 6개 이후 화학공학 복제기로 주문 한 장에 2스택을 채우고, 트롤 왕의 둔기 압도가 달린 리 신에게 +8|+8을 몰아 공격하세요.",
      },
      {
        title: "별벼림 건틀릿 / 트롤 왕의 둔기",
        condition: "유물 슬롯 3개",
        slots: ["R0082", "R0002", "R0125"],
        tip: "별벼림 건틀릿 시작 마나로 일찍 전개하되, 리 신 공격 라운드에 쓸 주문 두 장 분량의 마나는 남겨 두세요.",
      },
    ],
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
