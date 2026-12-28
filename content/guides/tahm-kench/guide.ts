import { zoeSource } from "@/content/adventures/zoe-source";
import { edition } from "../edition";
import wiki from "@/content/sources/wiki/tahm-kench.json";
import relicGuide from "@/content/sources/runeterra-relics/tahm-kench.json";
import regional from "@/content/sources/dcinside/680511.json";
import powerGlossary from "@/content/glossary/powers.generated.json";
import type { PowerPick } from "../types";
import { sources } from "@/content/sources";

const glossary = powerGlossary as Record<string, { name: string; effect: string; rarity: string }>;
const pickPower = (id: string, note: string, core = false): PowerPick => {
  const entry = glossary[id];
  return { id, name: entry?.name ?? id, effect: entry?.effect ?? "", rarity: entry?.rarity as PowerPick["rarity"], note, ...(core ? { core: true } : {}) };
};

export default edition(
  {
    revision: { version: "1.1.3", patch: "7.12", reviewedAt: "2026-12-27" },
    overview: {
      headline: "삼켜도 탐 켄치가 버틸 적부터 고르세요",
      intro:
        "탐 켄치의 남은 체력과 비교해 공격력이 낮은 적부터 구속하며 능력치를 키우세요.",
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
        adventures: ["zoe"],
        zoeTip: "피해를 버텨 능력치와 키워드를 쌓고 공격력 10을 넘겨 압도와 도전자를 여세요. 라운드 종료 전 도전자나 구속으로 포로를 먼저 삼키면 적 챔피언 증원을 막을 수 있습니다.",
        title: "감시자의 판금 / 잔인한 실험",
        condition: "유물 슬롯 3개",
        priority: "general",
        additionalSources: [zoeSource(1, 3, 735)],
        slots: ["R0159", "R0122", "R0058"],
        tip: "잔인한 실험의 피해 1과 약한 교전을 여러 번 버티면 3성의 +2|+2 강화와 감시자의 판금의 +3|+3 및 키워드가 함께 쌓입니다. 능력치가 크게 오른 탐 켄치에 별에게 선택받은 자까지 더해지면 재생과 도전자로 전장을 장악하기 쉽습니다.",
      },
      {
        title: "별벼림 건틀릿 / 바위의 위력",
        condition: "유물 슬롯 3개",
        priority: "general",
        slots: ["R0082", "R0091", "R0006"],
        tip: "바위의 위력으로 체력을 올려 별벼림 건틀릿의 시작 마나를 챙기고 워모그의 갑옷의 재생으로 버티며 운영하세요. 다만 체력이 크게 빠진 상태에서 무리하게 공격력이 높은 적을 구속하다 끊기지 않도록 주의해야 합니다.",
      },
    ],
    powers: [
      pickPower("P0035", "매 라운드 종료 시 아군 전체에 피해 2를 입혀 탐 켄치의 생존 강화 효과를 자동으로 발동시킵니다.", true),
      pickPower("P0089", "피해를 버티고 생존할 때마다 능력치가 추가로 올라 1성·3성 성좌 효과와 그대로 중첩됩니다.", true),
      pickPower("P0082", "체력이 높은 탐 켄치와 아군이 공격할 때마다 공격력까지 함께 끌어올립니다.", true),
      pickPower("P0083", "피해를 입힌 적의 공격력을 깎아 탐 켄치가 부담 없이 구속할 수 있는 대상을 늘려 줍니다."),
      pickPower("P0075", "마나가 빠르게 늘어나 탐 켄치와 절대 미각을 매 라운드 여유롭게 사용할 수 있습니다."),
    ],
    powersNote: "아군에게 보호막을 과도하게 주거나 적을 바로 처치해 버리는 능력은 자해·생존 강화와 구속 스택을 쌓기 어렵게 만듭니다.",
    powerRefs: [sources.riotPowers],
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
