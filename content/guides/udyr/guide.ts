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
      win: "레벨 업 조건 / 태세 전환 3장 이상을 사용해야 합니다.",
    },
    tactics: [
      [
        "첫 손패",
        "초반 후보는 전조의 매 / 타고난 장인 / 내면의 야수입니다. 선공이면 먼저 낼 유닛을, 후공이면 첫 공격을 막을 수단을 남기세요.",
      ],
      [
        "모험 중 선택",
        "회복할 시간이 필요하면 재생을, 공격력이 충분하면 압도를 고르세요.",
      ],
    ],
    growth: [
      [
        "첫 목표 / 2성 몰입 상태",
        "시작 마나가 늘면 전조의 매 등 초반 카드를 더 일찍 쓸 수 있습니다.",
      ],
      [
        "3성 / 태세 숙련도 II",
        "강화되는 효과 / 태세 전환 카드로 아군 하나를 대상으로 지정하면 해당 아군에게 +1|+1을 부여합니다. 라운드마다 처음으로 아군에게 태세 전환 카드를 사용하면 해당 아군이 최약인 적을 타격합니다.",
      ],
    ],
    builds: [
      {
        title: "비밀 기술 / 장전된 화약",
        condition: "유물 슬롯 3개",
        slots: ["R0085", "R0065", "R0104"],
        tip: "스웨인의 까마귀 군대 시작 피해(약탈)로 우디르를 일찍 내고, 비밀 기술이 적용된 태세 전환 주문으로 능력치를 두 배씩 키우세요.",
      },
      {
        title: "별벼림 건틀릿 / 빛나는 구",
        condition: "유물 슬롯 3개",
        slots: ["R0082", "R0026", "R0085"],
        tip: "별벼림 건틀릿 시작 마나로 튼튼한 아군을 먼저 전개한 뒤, 비밀 기술로 2배 강화되는 태세 전환을 몰아주세요.",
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
