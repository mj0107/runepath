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
      win: "르블랑이 전장에 있는 상태에서 피해를 15 이상 입히면 레벨 업하며 손에 거울 환영 1장을 생성합니다. 레벨 업 뒤에도 피해를 15 쌓을 때마다 거울 환영을 다시 얻거나 비용을 1 줄여 복제 공격을 계속 이어 갈 수 있습니다.",
    },
    tactics: [
      [
        "첫 손패",
        "공격 시 적 넥서스에 피해를 1 주는 1비용 군단 파괴 공작원과 방어당하면 공격력이 5까지 오르는 1비용 몸부림치는 거북룡을 우선 남기세요. 부족한 피해를 메우거나 적 방어막을 벗길 수 있는 1비용 신속 주문 단검도 초반 전투에 쓸모가 많습니다.",
      ],
      ["운영 주의점", "공격력을 보태는 주문은 상대가 방어를 정한 뒤 쓰세요."],
    ],
    growth: [
      [
        "2성 어디든, 누구든",
        "시작 마나가 1 늘어 첫 라운드부터 초반 유닛을 여럿 깔고 2라운드에 바로 르블랑을 낼 수 있습니다. 챔피언을 레벨 업시킨 뒤에는 아군이 공격할 때마다 공격 준비 상태인 하루살이 르블랑이 함께 소환되어 소환 효과와 화력이 크게 늘어납니다.",
      ],
      [
        "3성 현혹의 비수 II",
        "매 라운드 시작마다 손에 들어오는 일회용 예리한 결의의 비용이 1 감소에서 0으로 바뀝니다. 마나를 전혀 쓰지 않고 매 라운드 공격력을 올려 르블랑의 피해 15 레벨 업과 교전 승리를 훨씬 쉽게 챙길 수 있습니다.",
      ],
    ],
    builds: [
      {
        title: "별에게 선택받은 자 / 추적자의 검",
        condition: "유물 슬롯 3개",
        slots: ["R0058", "R0040", "R0040"],
        tip: "상대가 유닛을 전개한 뒤 르블랑을 내면 추적자의 검 두 개가 약한 적부터 타격해 레벨 업 조건을 단숨에 채웁니다. 별에게 선택받은 자로 공격력을 10 이상까지 키우면 압도와 재생, 도전자까지 붙어 2성 하루살이 르블랑 복제 공격만으로 전장을 쓸어 버립니다.",
      },
    ],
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
