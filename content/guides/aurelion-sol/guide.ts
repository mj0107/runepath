import { edition } from "../edition";
import wiki from "@/content/sources/wiki/aurelion-sol.json";
import relicGuide from "@/content/sources/runeterra-relics/aurelion-sol.json";
import regional from "@/content/sources/dcinside/680512.json";

export default edition(
  {
    revision: { version: "1.0.0", patch: "7.12", reviewedAt: "2026-12-17" },
    overview: {
      headline: "생성 카드를 먼저 사용하세요",
      intro:
        "저비용 생성 카드로 손에 있는 챔피언 비용을 줄여 아우렐리온 솔을 일찍 소환합니다.",
      win: "라운드 종료 시 아군 공격력의 합이 20 이상이면 아우렐리온 솔이 레벨 업합니다. 레벨 업하면 내 모든 천상 카드의 비용이 0이 돼 후반 전장을 단숨에 장악합니다.",
    },
    tactics: [
      [
        "첫 손패",
        "1비용으로 천상 카드를 기원하는 우주의 그림꾼과 타격할 때마다 보석을 만드는 산양을 우선 남기세요. 무한 목도는 2비용 즉발로 기원해 생성 카드 사용 횟수를 챙겨 주므로 초반 챔피언 비용을 줄일 때 유용합니다.",
      ],
      [
        "모험 중 선택",
        "지원 챔피언과 보상은 저비용 생성 카드를 꾸준히 공급하는 쪽이 좋습니다. 생성 카드를 많이 쓸수록 아우렐리온 솔과 지원 챔피언이 전장에 더 일찍 나옵니다.",
      ],
    ],
    growth: [
      [
        "2성 우주의 창조자",
        "시작 마나가 1 늘고 내가 생성한 모든 카드에 희귀급 또는 서사급 아이템이 붙습니다. 기원으로 생성한 천상 카드와 보석의 가치가 크게 올라 초반부터 전장을 밀어붙이기 한결 편해집니다.",
      ],
      [
        "3성 별의 광휘 II",
        "생성 카드를 쓸 때마다 아군 챔피언의 비용이 1 대신 2씩 줄어듭니다. 생성 카드 몇 장만 써도 10비용 아우렐리온 솔을 초반 라운드에 곧바로 소환할 수 있습니다.",
      ],
    ],
    builds: [
      {
        title: "별벼림 건틀릿 / 완성형 마공학 핵",
        condition: "유물 슬롯 3개",
        slots: ["R0082", "R0125", "R0086"],
        tip: "별벼림 건틀릿으로 시작 마나를 챙기고 완성형 마공학 핵과 주문술사의 교향곡이 만드는 무료 생성 카드를 연달아 쓰세요. 비용이 줄어든 아우렐리온 솔과 지원 챔피언을 첫 라운드부터 차례로 내기 좋습니다.",
      },
      {
        title: "별벼림 건틀릿 / 완성형 마공학 핵",
        condition: "유물 슬롯 3개",
        slots: ["R0082", "R0125", "R0130"],
        tip: "별벼림 건틀릿의 시작 마나와 완성형 마공학 핵의 생성 카드로 첫 챔피언을 빠르게 소환하세요. 챔피언을 낼 때마다 즉시 레벨 업하므로 데마시아의 수호자 효과로 럭스와 가렌까지 연달아 불러냅니다.",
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
