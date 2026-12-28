import { zoePost, zoeSource } from "@/content/adventures/zoe-source";
import { edition } from "../edition";
import powerGlossary from "@/content/glossary/powers.generated.json";
import type { PowerPick } from "../types";
import { sources } from "@/content/sources";
import wiki from "@/content/sources/wiki/kindred.json";
import relicGuide from "@/content/sources/runeterra-relics/kindred.json";
import regional from "@/content/sources/dcinside/652162.json";

const glossary = powerGlossary as Record<
  string,
  { name: string; effect: string; rarity: string }
>;
const pickPower = (id: string, note: string, core = false): PowerPick => {
  const entry = glossary[id];
  return {
    id,
    name: entry?.name ?? id,
    effect: entry?.effect ?? "",
    rarity: entry?.rarity as PowerPick["rarity"],
    note,
    ...(core ? { core: true } : {}),
  };
};

export default edition(
  {
    revision: { version: "1.1.4", patch: "7.12", reviewedAt: "2026-12-28" },
    overview: {
      headline: "사냥감을 첫 희생에 쓰세요",
      intro:
        "킨드레드를 낸 다음 사냥감을 처치해 적에게 표식을 붙이고 라운드 종료까지 기다리세요.",
      win: "킨드레드가 전장에 있는 상태에서 자신의 표식이 붙은 적을 둘 이상 살해하면 레벨 업합니다. 레벨 업 뒤에는 매 라운드 처음 유닛을 살해할 때마다 표식을 남기면서 +2|+2까지 함께 얻어 킨드레드의 능력치가 빠르게 올라갑니다.",
    },
    tactics: [
      [
        "첫 손패",
        "1비용 날개와 파도는 최초의 파도나 최후의 바람으로 초반 희생과 살해를 돕고 2비용 흐릿한 우상은 사냥감을 함께 세웁니다. 이 둘을 우선 남기세요. 아군이 사망한 라운드에 피해를 4 주는 3비용 신속 주문 칠흑의 창도 큰 적을 끊을 때 유용합니다.",
      ],
      [
        "운영 주의점",
        "표식이 붙은 적은 라운드 종료에 알아서 처치되므로 별도 처치 주문을 쓰면 자원이 낭비됩니다.",
      ],
    ],
    growth: [
      [
        "2성 죽음의 원",
        "시작 마나가 1 늘어 4비용 킨드레드를 더 일찍 내고 초반 살해 수단을 함께 쓰기 편해집니다. 매 라운드 시작마다 손에 영혼의 여정이 생성되고 이미 손에 있으면 비용이 2씩 줄어 아군이나 적을 처치하며 표식을 이어 가기 좋습니다.",
      ],
      [
        "3성 잿빛 회귀 II",
        "아군이나 표식을 받은 유닛을 살해할 때 적 넥서스에 들어가는 피해가 1에서 2로 두 배 늘어납니다. 사냥감과 표식 처치를 반복하는 것만으로 적 넥서스 체력을 빠르게 깎아 낼 수 있습니다.",
      ],
    ],
    builds: [
      {
        adventures: ["zoe"],
        zoeTip: "킨드레드를 내 표식으로 체력을 1로 깎고 소용돌이 칼날의 전체 피해 1로 바로 끊은 뒤, 저렴해진 챔피언 주문으로 포로와 변신 적을 정리하세요.",
        title: "킨드레드의 표식 / 소용돌이 칼날",
        condition: "유물 슬롯 3개",
        priority: "general",
        additionalSources: [zoeSource(2, 6, 369)],
        slots: ["R0185", "R0160", "R0061"],
        tip: "킨드레드의 표식으로 체력이 1이 된 가장 약한 적을 소용돌이 칼날의 전체 피해 1로 바로 정리하세요. 표식 처치와 3성 넥서스 피해를 한 번에 챙기고 메아리치는 영혼으로 킨드레드와 챔피언 주문을 꾸준히 뽑아 이어 가면 됩니다.",
      },
      {
        title: "불사 활용 (선택형)",
        condition: "유물 슬롯 3개",
        priority: "general",
        slots: [],
        choices: [
          {
            pick: 1,
            options: ["R0185", "R0166", "R0007"],
            note: "불사 부여 · 추천순",
          },
          {
            pick: 2,
            options: ["R0040", "R0052", "R0018"],
            repeatable: true,
            note: "소환 효과 활용",
          },
        ],
        tip: "불사가 붙은 킨드레드에 챔피언 주문을 반복 사용해 선택한 소환 유물 효과를 여러 번 터뜨리세요.",
      },
      {
        title: "킨드레드의 표식 / 추적자의 검 / 추적자의 검",
        adventures: ["zoe"],
        zoeEvidence: "guide",
        condition: "10성 조이 모험",
        priority: "adventure",
        slots: ["R0185", "R0040", "R0040"],
        communitySources: [zoePost(682887), zoeSource(1, 5, 366)],
        tip: "포로가 나온 뒤 킨드레드를 소환하면 최약인 적의 체력을 1로 낮추고 추적자의 검 두 개로 연달아 타격합니다. 불사로 부활할 때도 소환 효과가 발동합니다.",
      },
    ],
    powers: [
      pickPower(
        "P0466",
        "표식이나 주문으로 전투 외 사망한 적이 생길 때마다 적 넥서스에 큰 피해를 줍니다.",
        true,
      ),
      pickPower(
        "P0074",
        "매 턴 첫 카드를 복사해 사냥감·살해 주문과 표식을 빠르게 굴릴 수 있습니다.",
        true,
      ),
      pickPower(
        "P0064",
        "최강인 적을 매 라운드 기절시켜 표식이 터지는 라운드 종료까지 버티기 쉽습니다.",
      ),
      pickPower(
        "P0113",
        "영혼의 여정과 칠흑의 창 같은 살해 주문 비용을 줄여 매 라운드 회전력을 높입니다.",
      ),
      pickPower(
        "P0084",
        "2성 효과로 생성되는 영혼의 여정 비용을 추가로 줄여 줍니다.",
      ),
      pickPower(
        "P0104",
        "매 라운드 일회용 단검으로 체력 1 적이나 사냥감을 정리해 살해와 표식을 발동합니다.",
      ),
    ],
    powersNote:
      "표식이 붙은 적은 라운드 종료에 처치되므로 추가 처치 주문을 아끼고, 전투 외 사망·살해 트리거를 살리는 능력을 우선 고르세요.",
    powerRefs: [sources.riotPowers],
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
