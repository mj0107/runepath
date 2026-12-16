import { edition } from "../edition";
import wiki from "@/content/sources/wiki/viktor.json";
import relicGuide from "@/content/sources/runeterra-relics/viktor.json";
import regional from "@/content/sources/dcinside/680510.json";

export default edition(
  {
    revision: { version: "1.0.0", patch: "7.12", reviewedAt: "2026-12-17" },
    overview: {
      headline: "생성된 카드는 증강 아군 뒤에 쓰세요",
      intro: "증강 유닛을 여럿 내고 값싼 생성 카드로 전열을 키우세요.",
      win: "레벨 업 조건 / 생성된 카드를 7장 이상사용해야 합니다. ",
    },
    tactics: [
      [
        "첫 손패",
        "초반 후보는 제작소장 / 탄도 로봇 / 반복 개선입니다. 선공이면 먼저 낼 유닛을, 후공이면 첫 공격을 막을 수단을 남기세요.",
      ],
      [
        "모험 중 선택",
        "마공학 핵을 쓰기 전에 이번 라운드에 낼 증강 유닛을 확인하세요.",
      ],
    ],
    growth: [
      [
        "첫 목표 / 2성 기계들의 행진",
        "시작 마나가 늘면 제작소장 등 초반 카드를 더 일찍 쓸 수 있습니다.",
      ],
      [
        "3성 / 기술적 도약 II",
        "강화되는 효과 / 증강 효과를 가진 아군이 +1|+1을 가집니다. 내 증강 효과가 +0|+1을 추가로 부여합니다.",
      ],
    ],
    builds: [
      {
        title: "메아리치는 영혼 / 완성형 마공학 핵",
        condition: "6성 / 유물 슬롯 3개",
        slots: ["R0061", "R0125", "R0037"],
        tip: "키워드를 쌓아 공격력이 커진 뒤 두 배로 올리세요.",
      },
      {
        title: "완성형 마공학 핵 / 화학공학 복제기",
        condition: "4성 / 유물 슬롯 3개",
        slots: ["R0125", "R0048", "R0065"],
        tip: "먼저 넥서스를 건드려 빅토르를 할인하고 핵을 복제하세요.",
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
      url: "https://dd.b.pvp.net/7_12_0/set3/ko_kr/data/set3-ko_kr.json",
    },
  },
);
