import { edition } from "../edition";
import wiki from "@/content/sources/wiki/ashe.json";
import relicGuide from "@/content/sources/runeterra-relics/ashe.json";
import regional from "@/content/sources/dcinside/652161.json";

export default edition(
  {
    revision: { version: "1.0.0", patch: "7.12", reviewedAt: "2026-12-17" },
    overview: {
      headline: "동상에 걸린 적을 남겨 두세요",
      intro:
        "애쉬가 레벨 업하면 공격력이 0인 적이 방어하지 못합니다. 공격 직전에 남은 방어수를 얼리세요.",
      win: "레벨 업 조건 / 적 다섯 이상의 공격력을 0으로 감소시켜야 합니다. 레벨 업하면내 덱의 맨 위에 수정 화살 1장을 생성합니다.",
    },
    tactics: [
      [
        "첫 손패",
        "초반 후보는 전조의 매 / 아바로사 보초 / 전리품 공유입니다. 선공이면 먼저 낼 유닛을, 후공이면 첫 공격을 막을 수단을 남기세요.",
      ],
      ["모험 중 선택", "이미 공격력이 0인 유닛에 동상을 겹치지 마세요."],
    ],
    growth: [
      [
        "첫 목표 / 2성 아바로사 영혼",
        "시작 마나가 늘면 전조의 매 등 초반 카드를 더 일찍 쓸 수 있습니다.",
      ],
      [
        "3성 / 서리 화살 II",
        "강화되는 효과 / 라운드 시작: 이 라운드에 적의 최강인 유닛 하나를 동상에 걸리게 하고 약점 노출 상태로 만듭니다.",
      ],
    ],
    builds: [
      {
        title: "관리자의 관문 부수기 / 관리자의 관문 부수기",
        condition: "6성 / 유물 슬롯 3개",
        slots: ["R0038", "R0038", "R0038"],
        tip: "사용 전 공격력을 최대한 키워 세 번의 넥서스 타격을 노리세요.",
      },
      {
        title: "메아리치는 영혼 / 대장군의 대책",
        condition: "유물 슬롯 3개",
        slots: ["R0061", "R0020", "R0109"],
        tip: "챔피언 주문으로 라운드 시작 동상이 닿지 않은 적을 얼리세요.",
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
      url: "https://dd.b.pvp.net/7_12_0/set1/ko_kr/data/set1-ko_kr.json",
    },
  },
);
