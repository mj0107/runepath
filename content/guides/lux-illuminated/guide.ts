import { edition } from "../edition";
import wiki from "@/content/sources/wiki/lux-illuminated.json";
import relicGuide from "@/content/sources/runeterra-relics/lux-illuminated.json";
import regional from "@/content/sources/dcinside/652160.json";

export default edition(
  {
    revision: { version: "1.0.0", patch: "7.12", reviewedAt: "2026-12-17" },
    overview: {
      headline: "지원받을 아군을 오른쪽에 놓으세요",
      intro:
        "지원 순서를 맞추고 강화 주문으로 같은 아군을 다시 지정하면 영혼이 빠르게 쌓입니다.",
      win: "공격한 아군의 이로운 키워드와 공격 중 얻은 이로운 키워드 총합이 20 이상이 되면 레벨 업합니다. 이후 아군이 영혼 효과를 얻을 때마다 한 번 더 얻어 성장 속도가 배로 빨라집니다.",
    },
    tactics: [
      [
        "첫 손패",
        "1비용 자로 라이트페더로 손의 아군에게 영혼을 미리 붙이고 2비용 광명 요정으로 지원 연계를 준비하세요. 진형을 갖춰라!는 즉발 주문이라 교전 중 아군을 살리면서 대상 지정 효과까지 함께 챙기기 좋습니다.",
      ],
      [
        "운영 주의점",
        "지원해 주는 유닛이나 지원받는 유닛이 먼저 끊기면 영혼과 여파 누적이 멈춥니다. 첫 공격에 들어가기 전까지는 두 유닛을 안전하게 살려 두세요.",
      ],
    ],
    growth: [
      [
        "2성 영감을 주는 존재",
        "시작 마나가 1 늘어 1라운드부터 광명 요정이나 자로 라이트페더를 안정적으로 꺼낼 수 있습니다. 매 라운드 손에 프리즘 보호막이 생기거나 비용이 줄어 아군을 보호하면서 대상 지정 효과도 꾸준히 발동합니다.",
      ],
      [
        "3성 빛이 우리를 인도해요 II",
        "1성에서는 대상 지정이나 지원 시 영혼만 붙지만 3성에서는 여파 효과까지 함께 부여합니다. 공격할 때마다 이로운 키워드 총합과 직접 피해가 같이 쌓여 레벨 업과 넥서스 압박이 모두 빨라집니다.",
      ],
    ],
    builds: [
      {
        title: "럭스의 찬란히 빛나는 지휘봉 / 공포분쇄 도끼",
        condition: "유물 슬롯 3개",
        slots: ["R0098", "R0097", "R0062"],
        tip: "공격 전에 영혼과 여파를 여러 아군에게 미리 붙여 두세요. 공격 시 공포분쇄 도끼의 가속 효과가 발동해 전장의 아군 전체가 한꺼번에 강해집니다.",
      },
    ],
  },
  {
    wiki,
    relicGuide,
    regional,
    cardSet: {
      title: "Data Dragon 카드",
      url: "https://dd.b.pvp.net/7_12_0/set9/ko_kr/data/set9-ko_kr.json",
    },
  },
);
