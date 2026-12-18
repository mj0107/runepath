import { edition } from "../edition";
import wiki from "@/content/sources/wiki/teemo.json";
import relicGuide from "@/content/sources/runeterra-relics/teemo.json";
import regional from "@/content/sources/dcinside/652163.json";

export default edition(
  {
    revision: { version: "1.0.0", patch: "7.12", reviewedAt: "2026-12-17" },
    overview: {
      headline: "공격으로 심고 타격으로 늘리세요",
      intro:
        "티모가 없어도 작은 유닛으로 공격해 버섯을 심고 레벨 업한 티모로 넥서스를 타격하세요.",
      win: "레벨 업 조건 / 독버섯 15개 이상을 설치해야 합니다.",
    },
    tactics: [
      [
        "첫 손패",
        "초반 후보는 패류학자 / 버섯 강아지 / 스트레스 방어입니다. 선공이면 먼저 낼 유닛을, 후공이면 첫 공격을 막을 수단을 남기세요.",
      ],
      ["모험 중 선택", "포착 불가 방어수가 남아 있으면 먼저 제거하세요."],
    ],
    growth: [
      [
        "첫 목표 / 2성 재빠른 타격",
        "시작 마나가 늘면 패류학자 등 초반 카드를 더 일찍 쓸 수 있습니다.",
      ],
      [
        "3성 / 전투 준비 완료 II",
        "강화되는 효과 / 아군이 공격 시 적 덱에 독버섯 열을 설치합니다.",
      ],
    ],
    builds: [
      {
        title: "무해한 허수아비 / 메아리치는 영혼",
        condition: "유물 슬롯 3개",
        slots: ["R0121", "R0061", "R0050"],
        tip: "돌풍의 정찰로 1라운드부터 두 번 공격해 티모로 적 덱 독버섯을 순식간에 두 배씩 불리고, 무해한 허수아비 공포 선사로 버섯을 바로 터뜨리세요.",
      },
      {
        title: "수호자의 서약 / 별 보석",
        condition: "유물 슬롯 3개",
        slots: ["R0064", "R0043", "R0043"],
        tip: "티모를 낸 뒤 수호자의 서약으로 덱에 2레벨 챔피언을 섞고, 별 보석 두 개로 4코스트 할인된 2레벨 챔피언들을 쏟아내 몰아치세요.",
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
