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
        "공격 순서를 맞추고 강화 주문으로 같은 아군을 다시 지정해 영혼을 쌓으세요.",
      win: "레벨 업 조건 / 공격한 아군의 이로운 키워드와 아군이 공격 중 얻은 이로운 키워드의 총합이 20 이상이 되어야 합니다. ",
    },
    tactics: [
      [
        "첫 손패",
        "초반 후보는 자로 라이트페더 / 광명 요정 / 진형을 갖춰라!입니다. 선공이면 먼저 낼 유닛을, 후공이면 첫 공격을 막을 수단을 남기세요.",
      ],
      [
        "모험 중 선택",
        "지원 대상이 사라지면 강화가 끊기니 첫 공격 전에는 둘을 모두 살리세요.",
      ],
    ],
    growth: [
      [
        "첫 목표 / 2성 영감을 주는 존재",
        "시작 마나가 늘면 자로 라이트페더 등 초반 카드를 더 일찍 쓸 수 있습니다.",
      ],
      [
        "3성 / 빛이 우리를 인도해요 II",
        "강화되는 효과 / 아군이 대상으로 지정되거나 지원을 받으면 해당 아군에게 영혼 및 여파 효과를 부여합니다.",
      ],
    ],
    builds: [
      {
        title: "럭스의 찬란히 빛나는 지휘봉 / 공포분쇄 도끼",
        condition: "유물 슬롯 3개",
        slots: ["R0098", "R0097", "R0062"],
        tip: "공격 전에 영혼과 여파를 넓게 나눠 도끼의 위력을 높이세요.",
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
      url: "https://dd.b.pvp.net/7_12_0/set9/ko_kr/data/set9-ko_kr.json",
    },
  },
);
