import { edition } from "../edition";
import wiki from "@/content/sources/wiki/tryndamere.json";
import relicGuide from "@/content/sources/runeterra-relics/tryndamere.json";
import regional from "@/content/sources/dcinside/652161.json";

export default edition(
  {
    revision: { version: "1.0.0", patch: "7.12", reviewedAt: "2026-12-17" },
    overview: {
      headline: "출전 명령을 쓸 시점을 고르세요",
      intro:
        "대형 아군으로 전투 교환을 유도하고 트린다미어의 첫 사망을 레벨 업 기회로 쓰세요.",
      win: "트린다미어는 사망 위기에 처하면 죽는 대신 레벨 업합니다. 레벨 업하면 능력치가 9/9로 오르고 공포와 강인함이 추가되어 전장을 버티기 쉬워집니다.",
    },
    tactics: [
      [
        "첫 손패",
        "야둘스크 설견을 남겨 공격하면서 덱 위 아군을 키우고 뾰로통한 포로로 초반 방어선을 세우세요. 강철의 영약은 1비용 즉발 주문이라 야둘스크 설견이 교전에서 살아남도록 돕기 좋습니다.",
      ],
      [
        "운영 주의점",
        "침묵이나 소멸을 맞으면 죽는 대신 레벨 업하는 효과가 막힙니다. 상대에게 남은 마나가 있다면 주문을 먼저 확인하고 진입하세요.",
      ],
    ],
    growth: [
      [
        "2성 피의 갈망",
        "시작 마나가 1 늘어나 초반 전개가 빨라지고 아군이 공격할 때마다 덱의 모든 아군에게 +1|+1이 부여됩니다. 초반부터 자주 공격해 두면 후반에 뽑는 대형 유닛이 훨씬 강해집니다.",
      ],
      [
        "3성 대장군의 맹세 II",
        "1성에서는 공격 토큰이 있는 라운드에만 출전 명령을 얻지만 3성에서는 매 라운드 시작마다 생성합니다. 이미 손에 들고 있다면 비용이 2씩 줄어들어 매 턴 부담 없이 덱의 유닛을 끌어낼 수 있습니다.",
      ],
    ],
    builds: [
      {
        title: "메아리치는 영혼 / 차원문 친구들",
        condition: "6성 / 유물 슬롯 3개",
        slots: ["R0061", "R0066", "R0050"],
        tip: "차원문 친구들로 대형 아군을 보태며 전장을 지키세요. 돌풍의 정찰이 붙은 트린다미어로 공격하면서 3성 출전 명령으로 덱의 유닛을 바로 소환할 수 있습니다.",
      },
      {
        title: "화학공학 복제기 / 카멜레온의 목걸이",
        condition: "3성 / 유물 슬롯 3개",
        slots: ["R0048", "R0028", "R0037"],
        tip: "카멜레온의 목걸이로 덱에 트린다미어 비중을 높여 두세요. 마나 보석이 6개 이상 모이면 화학공학 복제기로 용맹의 찬가가 만든 배가된 용기를 두 번 써서 공격력을 크게 키울 수 있습니다.",
      },
    ],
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
