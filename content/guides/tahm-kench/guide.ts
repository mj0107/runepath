import { edition } from "../edition";
import wiki from "@/content/sources/wiki/tahm-kench.json";
import relicGuide from "@/content/sources/runeterra-relics/tahm-kench.json";
import regional from "@/content/sources/dcinside/680511.json";

export default edition(
  {
    revision: { version: "1.0.0", patch: "7.12", reviewedAt: "2026-12-17" },
    overview: {
      headline: "삼켜도 탐 켄치가 버틸 적부터 고르세요",
      intro:
        "탐 켄치의 남은 체력과 적의 공격력을 비교해 작은 적부터 구속하며 능력치를 키우세요.",
      win: "탐 켄치가 유닛을 셋 이상 구속하면 레벨 업하며 구속한 적은 소멸시키고 아군은 해방합니다. 이후에는 공격할 때마다 같은 효과가 발동해 적의 핵심 유닛을 계속 전장에서 지울 수 있습니다.",
    },
    tactics: [
      [
        "첫 손패",
        "전갈 영감과 복스토푸스는 사용 시 스스로 피해를 입고 생존해 1성부터 바로 능력치가 오릅니다. 체력 물약도 함께 남겨 두면 초반 자해 피해와 교전 피해를 회복하며 아군을 살리기 좋습니다.",
      ],
      [
        "운영 주의점",
        "절대 미각으로 적을 구속하려 할 때 상대가 공격력 강화 주문으로 맞대응할 수 있습니다. 탐 켄치가 끊기지 않도록 회복이나 방어 주문을 남겨 둔 상태에서 쓰세요.",
      ],
    ],
    growth: [
      [
        "2성 장기 계약",
        "시작 마나가 1 늘어나고 유닛을 구속할 때마다 비용이 1 줄어든 복사본이 손에 생성됩니다. 적의 강한 추종자를 구속해 그대로 아군 전력으로 활용할 수 있습니다.",
      ],
      [
        "3성 형벌 애호가 II",
        "아군이 피해를 버티고 생존할 때 받는 강화가 1성의 +1|+1에서 +2|+2로 두 배가 됩니다. 자해 유닛과 탐 켄치가 교전 몇 번 만에 압도적인 체급으로 자라납니다.",
      ],
    ],
    builds: [
      {
        title: "감시자의 판금 / 잔인한 실험",
        condition: "유물 슬롯 3개",
        slots: ["R0159", "R0122", "R0058"],
        tip: "잔인한 실험의 피해 1과 약한 교전을 여러 번 버티면 3성의 +2|+2 강화와 감시자의 판금의 +3|+3 및 키워드가 함께 쌓입니다. 능력치가 크게 오른 탐 켄치에 별에게 선택받은 자까지 더해지면 재생과 도전자로 전장을 장악하기 쉽습니다.",
      },
      {
        title: "별벼림 건틀릿 / 바위의 위력",
        condition: "유물 슬롯 3개",
        slots: ["R0082", "R0091", "R0006"],
        tip: "바위의 위력으로 체력을 올려 별벼림 건틀릿의 시작 마나를 챙기고 워모그의 갑옷의 재생으로 버티며 운영하세요. 다만 체력이 크게 빠진 상태에서 무리하게 공격력이 높은 적을 구속하다 끊기지 않도록 주의해야 합니다.",
      },
    ],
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
