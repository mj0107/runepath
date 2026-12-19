import { edition } from "../edition";
import wiki from "@/content/sources/wiki/udyr.json";
import relicGuide from "@/content/sources/runeterra-relics/udyr.json";
import regional from "@/content/sources/dcinside/652161.json";

export default edition(
  {
    revision: { version: "1.0.0", patch: "7.12", reviewedAt: "2026-12-17" },
    overview: {
      headline: "태세 전환을 쓸 대상을 먼저 정하세요",
      intro:
        "우디르의 타격으로 태세 전환을 확보하고 다음 교전에 필요한 능력치를 더하세요.",
      win: "태세 전환을 3장 이상 사용하면 우디르가 레벨 업합니다. 레벨 업 뒤에는 이 게임에서 사용한 태세 하나당 +1|+1을 얻어 교전력이 크게 올라갑니다.",
    },
    tactics: [
      [
        "첫 손패",
        "전조의 매로 덱 위 아군을 먼저 키우고 타고난 장인으로 초반 교전을 버티며 시간과 헌신을 챙기세요. 내면의 야수를 함께 남기면 즉발 강화와 함께 태세 전환 1장까지 일찍 확보할 수 있습니다.",
      ],
      [
        "운영 주의점",
        "체력을 회복할 여유가 필요하면 재생 태세를 고르고 공격력이 충분하다면 압도 태세로 마무리 각을 잡으세요.",
      ],
    ],
    growth: [
      [
        "2성 몰입 상태",
        "시작 마나가 1 늘어나고 태세 전환이 몰입 주문으로 빨라져 상대가 반응하기 전에 강화할 수 있습니다. 공격 토큰을 얻을 때마다 태세 전환 1장도 자동으로 손에 들어와 우디르 레벨 업이 빨라집니다.",
      ],
      [
        "3성 태세 숙련도 II",
        "기존의 +1|+1 강화에 더해 라운드마다 처음으로 아군에게 태세 전환을 쓰면 그 아군이 최약인 적을 바로 타격합니다. 아군을 키우는 동시에 적 유닛까지 정리할 수 있어 전장 주도권을 잡기 쉽습니다.",
      ],
    ],
    builds: [
      {
        title: "비밀 기술 / 장전된 화약",
        condition: "유물 슬롯 3개",
        slots: ["R0085", "R0065", "R0104"],
        tip: "스웨인의 까마귀 군대로 게임 시작부터 적 넥서스에 피해를 입혀 장전된 화약의 약탈 비용 감소로 우디르를 일찍 내세요. 이후 비밀 기술이 적용된 태세 전환을 쓰면 능력치가 두 배씩 올라갑니다.",
      },
      {
        title: "별벼림 건틀릿 / 빛나는 구",
        condition: "유물 슬롯 3개",
        slots: ["R0082", "R0026", "R0085"],
        tip: "빛나는 구로 체력을 보강해 별벼림 건틀릿의 시작 마나 효과를 챙기고 튼튼한 아군을 먼저 전개하세요. 그 아군에게 비밀 기술로 두 배 강화되는 태세 전환을 몰아주면 전장을 쉽게 장악할 수 있습니다.",
      },
    ],
  },
  {
    wiki,
    relicGuide,
    regional,
    cardSet: {
      title: "Data Dragon 카드",
      url: "https://dd.b.pvp.net/7_12_0/set5/ko_kr/data/set5-ko_kr.json",
    },
  },
);
