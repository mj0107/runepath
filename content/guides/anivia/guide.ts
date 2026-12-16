import { edition } from "../edition";
import wiki from "@/content/sources/wiki/anivia.json";
import relicGuide from "@/content/sources/runeterra-relics/anivia.json";
import regional from "@/content/sources/dcinside/652161.json";

export default edition(
  {
    revision: { version: "1.0.0", patch: "7.12", reviewedAt: "2026-12-17" },
    overview: {
      headline: "원소 주문으로 각성을 앞당기세요",
      intro:
        "원소 주문과 스킬로 마나 보석을 늘리고 애니비아의 공격으로 적 전체를 약화하세요.",
      win: "레벨 업 조건 / 각성해야 합니다.",
    },
    tactics: [
      [
        "첫 손패",
        "초반 후보는 뼈 점술가 / 떠돌이 주술사 / 매서운 바람입니다. 선공이면 먼저 낼 유닛을, 후공이면 첫 공격을 막을 수단을 남기세요.",
      ],
      [
        "모험 중 선택",
        "얼음불사조 알이 깨어나기 전까지 버틸 방어 유닛을 확보하세요.",
      ],
    ],
    growth: [
      [
        "첫 목표 / 2성 빙하 범람",
        "시작 마나가 늘면 뼈 점술가 등 초반 카드를 더 일찍 쓸 수 있습니다.",
      ],
      [
        "3성 / 겨울의 은혜 II",
        "강화되는 효과 / 원소 주문이나 스킬을 사용하면 빈 마나 보석 하나를 얻습니다.",
      ],
    ],
    builds: [
      {
        title: "화학공학 복제기 / 수호 천사",
        condition: "유물 슬롯 3개",
        slots: ["R0048", "R0007", "R0089"],
        tip: "주문을 복제해 전열을 정리하고 부활을 위해 자리를 비워 두세요.",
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
