import { edition } from "../edition";
import wiki from "@/content/sources/wiki/janna.json";
import relicGuide from "@/content/sources/runeterra-relics/janna.json";
import regional from "@/content/sources/dcinside/680510.json";

export default edition(
  {
    revision: { version: "1.0.0", patch: "7.12", reviewedAt: "2026-12-17" },
    overview: {
      headline: "비용이 줄어든 카드를 쓰고 다음 장을 뽑으세요",
      intro: "덱 위 카드의 비용이 줄어든 뒤 뽑기를 사용해 비용 감소를 이어 가세요.",
      win: "잔나가 전장에 있는 상태에서 비용이 감소된 카드를 8장 사용하면 레벨 업합니다. 레벨 업 뒤에는 포착 불가를 얻고 뽑는 모든 카드의 비용이 그 라운드에 1씩 줄어 패 순환이 한층 빨라집니다.",
    },
    tactics: [
      [
        "첫 손패",
        "타격으로 주문 마나를 보태는 1비용 제작소장과 매 라운드 발화를 만들어 주는 2비용 탄도 로봇을 우선 남기세요. 같은 라운드에 카드를 여럿 쓴 뒤 피해가 커지는 집중 주문 울부짖는 돌풍은 상대 초반 유닛을 정리할 때 챙기면 좋습니다.",
      ],
      [
        "운영 주의점",
        "비용이 줄어든 카드 없이 뽑기만 하면 손패가 무거워질 수 있습니다.",
      ],
    ],
    growth: [
      [
        "2성 폭풍의 눈",
        "시작 마나가 1 늘어 초반 유닛 전개와 잔나 소환 시점이 앞당겨집니다. 비용이 감소된 카드를 낼 때마다 가장 약한 아군에게 +1|+1이 붙어 패를 돌리는 것만으로 전장 체급이 함께 올라갑니다.",
      ],
      [
        "3성 상승 기류 II",
        "1성에서는 비용이 줄어든 카드를 쓸 때 덱 맨 위 1장만 비용이 줄지만 3성에서는 2장의 비용이 각각 1씩 줄어듭니다. 카드를 연달아 뽑을수록 비용 감소가 겹쳐 한 라운드에 많은 카드를 쏟아내기 쉬워집니다.",
      ],
    ],
    builds: [
      {
        title: "메아리치는 영혼 / 이글거리는 광휘",
        condition: "유물 슬롯 3개",
        slots: ["R0061", "R0123", "R0182"],
        tip: "이글거리는 광휘와 메아리치는 영혼으로 0~1마나 주문을 연달아 써서 3성 비용 감소를 계속 발동하세요. 돌풍 건틀릿의 조율과 신성한 은혜까지 더해지면 아군 전체의 능력치가 빠르게 올라갑니다.",
      },
      {
        title: "수호자의 서약 / 별 보석",
        condition: "유물 슬롯 3개",
        slots: ["R0064", "R0043", "R0043"],
        tip: "잔나를 낸 뒤 수호자의 서약과 별 보석으로 비용이 줄어든 챔피언들을 연달아 사용하세요. 별 보석 두 개가 겹치면 2레벨 챔피언을 훨씬 가볍게 꺼내며 3성 비용 감소까지 이어 갈 수 있습니다.",
      },
    ],
  },
  {
    wiki,
    relicGuide,
    regional,
    cardSet: {
      title: "Data Dragon 카드",
      url: "https://dd.b.pvp.net/7_12_0/set8/ko_kr/data/set8-ko_kr.json",
    },
  },
);
