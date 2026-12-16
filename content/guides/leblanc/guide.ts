import { edition } from "../edition";
import wiki from "@/content/sources/wiki/leblanc.json";
import relicGuide from "@/content/sources/runeterra-relics/leblanc.json";
import regional from "@/content/sources/dcinside/680508.json";

export default edition(
  {
    revision: { version: "1.0.0", patch: "7.12", reviewedAt: "2026-12-17" },
    overview: {
      headline: "복제할 때마다 타격하세요",
      intro:
        "선제공격으로 피해를 누적한 뒤 르블랑 복제본으로 남은 적을 정리하세요.",
      win: "레벨 업 조건 / 소환된 상태에서 피해를 15 이상 입혀야 합니다.  레벨 업하면손에 거울 환영 1장을 생성합니다.",
    },
    tactics: [
      [
        "첫 손패",
        "초반 후보는 군단 파괴 공작원 / 몸부림치는 거북룡 / 단검입니다. 선공이면 먼저 낼 유닛을, 후공이면 첫 공격을 막을 수단을 남기세요.",
      ],
      ["모험 중 선택", "공격력을 보태는 주문은 상대가 방어를 정한 뒤 쓰세요."],
    ],
    growth: [
      [
        "첫 목표 / 2성 어디든, 누구든",
        "시작 마나가 늘면 군단 파괴 공작원 등 초반 카드를 더 일찍 쓸 수 있습니다.",
      ],
      [
        "3성 / 현혹의 비수 II",
        "강화되는 효과 / 라운드 시작: 손에 일회용 예리한 결의 1장을 생성합니다. 이 카드는 비용이 0입니다.",
      ],
    ],
    builds: [
      {
        title: "별에게 선택받은 자 / 추적자의 검",
        condition: "유물 슬롯 3개",
        slots: ["R0058", "R0040", "R0040"],
        tip: "검 두 자루가 약한 적부터 정리하도록 상대가 전개한 뒤 르블랑을 내세요.",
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
      url: "https://dd.b.pvp.net/7_12_0/set4/ko_kr/data/set4-ko_kr.json",
    },
  },
);
