import { edition } from "../edition";
import wiki from "@/content/sources/wiki/miss-fortune.json";
import relicGuide from "@/content/sources/runeterra-relics/miss-fortune.json";
import regional from "@/content/sources/dcinside/680511.json";

export default edition(
  {
    revision: { version: "1.0.0", patch: "7.12", reviewedAt: "2026-12-17" },
    overview: {
      headline: "작은 공격도 빠뜨리지 마세요",
      intro: "미스 포츈을 후열에 두고 원숭이로 공격해 스킬을 반복하세요.",
      win: "레벨 업 조건 / 소환된 상태에서 4번 공격해야 합니다.",
    },
    tactics: [
      [
        "첫 손패",
        "초반 후보는 명사수 해적 / 톱니 갈고리단 도살자 / 총알은 비를 타고입니다. 선공이면 먼저 낼 유닛을, 후공이면 첫 공격을 막을 수단을 남기세요.",
      ],
      [
        "모험 중 선택",
        "정찰 유닛은 혼자 먼저 공격해 공격 토큰을 남긴 뒤, 다른 유닛들과 함께 한 번 더 공격해 미스 포츈 스킬을 두 번 발동하세요.",
      ],
    ],
    growth: [
      [
        "첫 목표 / 2성 지명 수배자",
        "시작 마나가 늘면 명사수 해적 등 초반 카드를 더 일찍 쓸 수 있습니다.",
      ],
      [
        "3성 / 화약 나르는 원숭이들뿐 II",
        "강화되는 효과 / 라운드 시작: 화약 나르는 원숭이 하나를 소환합니다.",
      ],
    ],
    builds: [
      {
        title: "메아리치는 영혼 / 이글거리는 광휘",
        condition: "유물 슬롯 3개",
        slots: ["R0061", "R0123", "R0020"],
        tip: "이글거리는 광휘와 메아리치는 영혼으로 저렴한 주문을 계속 돌려, 공격 횟수를 쌓는 동안 아군 추종자들이 버티게 하세요.",
      },
      {
        title: "대장군의 대책 / 루덴의 폭풍",
        condition: "유물 슬롯 3개",
        slots: ["R0020", "R0017", "R0013"],
        tip: "루덴의 폭풍으로 스킬·총알은 비를 타고 피해를 올려, 적 방어 유닛이 전투에서 버티기 전에 정리하세요.",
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
