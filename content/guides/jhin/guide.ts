import { edition } from "../edition";
import wiki from "@/content/sources/wiki/jhin.json";
import relicGuide from "@/content/sources/runeterra-relics/jhin.json";
import regional from "@/content/sources/dcinside/680514.json";

export default edition(
  {
    revision: { version: "1.0.0", patch: "7.12", reviewedAt: "2026-12-17" },
    overview: {
      headline: "네 번째 주문·스킬을 공격 전에 맞추세요",
      intro:
        "신속 주문과 스킬을 번갈아 써서 위험한 방어 유닛을 기절시키고 진으로 공격하세요.",
      win: "레벨 업 조건 / 신속 또는 집중 주문, 스킬을 12번 이상 사용해야 합니다.",
    },
    tactics: [
      [
        "첫 손패",
        "초반 후보는 명사수 해적 / 파괴단 신참 / 발열 광선입니다. 선공이면 먼저 낼 유닛을, 후공이면 첫 공격을 막을 수단을 남기세요.",
      ],
      [
        "모험 중 선택",
        "즉발 주문은 신속 주문과 다르므로 스택을 쌓을 때 구분하세요.",
      ],
    ],
    growth: [
      [
        "첫 목표 / 2성 무대 준비",
        "시작 마나가 늘면 명사수 해적 등 초반 카드를 더 일찍 쓸 수 있습니다.",
      ],
      [
        "3성 / 죽음의 미학 II",
        "강화되는 효과 / 신속 주문, 집중 주문 또는 스킬을 4번 사용할 때마다 손에 비용이 0인 강제 관람 1장을 생성합니다.",
      ],
    ],
    builds: [
      {
        title: "운명의 덱 / 역조 포대",
        condition: "유물 슬롯 3개",
        slots: ["R0134", "R0034", "R0108"],
        tip: "적 넥서스에 먼저 피해를 입혀 약탈을 켠 뒤 진을 내면, 역조 포대의 포탄 세례가 연달아 발동해 3성·레벨 업 스택을 한 번에 쌓습니다.",
      },
      {
        title: "화학공학 복제기 / 얼음 무덤",
        condition: "유물 슬롯 3개",
        slots: ["R0048", "R0109", "R0007"],
        tip: "얼음 무덤으로 진을 안전하게 꺼내고, 마나 보석 6개 이후 화학공학 복제기로 강제 관람·피해 주문을 두 번 써서 적 공격을 끊으세요.",
      },
    ],
  },
  {
    wiki,
    relicGuide,
    regional,
    cardSet: {
      title: "Data Dragon 카드",
      url: "https://dd.b.pvp.net/7_12_0/set6/ko_kr/data/set6-ko_kr.json",
    },
  },
);
