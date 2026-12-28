import { zoePost, zoeSource } from "@/content/adventures/zoe-source";
import { edition } from "../edition";
import powerGlossary from "@/content/glossary/powers.generated.json";
import type { PowerPick } from "../types";
import { sources } from "@/content/sources";
import wiki from "@/content/sources/wiki/mordekaiser.json";
import relicGuide from "@/content/sources/runeterra-relics/mordekaiser.json";
import regional from "@/content/sources/dcinside/652162.json";

const glossary = powerGlossary as Record<string, { name: string; effect: string; rarity: string }>;
const pickPower = (id: string, note: string, core = false): PowerPick => {
  const entry = glossary[id];
  return { id, name: entry?.name ?? id, effect: entry?.effect ?? "", rarity: entry?.rarity as PowerPick["rarity"], note, ...(core ? { core: true } : {}) };
};

export default edition(
  {
    revision: { version: "1.1.4", patch: "7.12", reviewedAt: "2026-12-28" },
    overview: {
      headline: "희생할 아군과 돌아올 자리를 준비하세요",
      intro:
        "불멸을 걸어 둔 아군을 처치해 다시 불러내며 소환 효과와 최후의 숨결을 반복하는 챔피언입니다.",
      win: "아군이 열다섯 이상 사망하면 모데카이저가 레벨 업하며 공격력이 5 이상인 아군은 두 배로 계산됩니다. 레벨 업 뒤 공격하면 게임이 끝날 때까지 유닛을 살해할 때마다 적 넥서스의 체력을 1씩 흡수합니다.",
    },
    tactics: [
      [
        "첫 손패",
        "부활 연계로 손패를 불려 주는 족쇄를 찬 유령과 초반 교전과 최후의 숨결 피해를 맡을 군단 폭탄병을 우선 남기세요. 2비용 신속 주문인 사악한 연회는 체력을 1 흡수하면서 새끼거미를 깔아 희생할 아군을 늘리기 좋습니다.",
      ],
      [
        "운영 주의점",
        "전장 6칸이 가득 차면 불멸이나 모데카이저 효과로 되살아날 유닛이 자리를 찾지 못해 사라집니다. 아군을 처치하기 전에는 항상 빈칸을 한 자리 이상 남겨 두세요.",
      ],
    ],
    growth: [
      [
        "2성 세 번의 삶",
        "시작 마나가 1 늘어 1라운드부터 군단 폭탄병이나 사악한 연회를 바로 쓸 수 있습니다. 부활한 아군마다 +2|+0과 압도가 붙어 공격력 5 이상 조건을 채우기도 쉽고 넥서스 마무리 힘도 커집니다.",
      ],
      [
        "3성 두 번의 죽음 II",
        "1성에서는 공격 토큰이 있는 라운드에만 불멸을 얻지만 3성에서는 매 라운드 시작마다 불멸을 받거나 비용이 1 줄어듭니다. 수비 라운드에도 아군을 살해하고 되살리며 사망 횟수를 훨씬 빠르게 채울 수 있습니다.",
      ],
    ],
    builds: [
      {
        title: "별벼림 건틀릿 / 그림자의 사도",
        condition: "유물 슬롯 3개",
        priority: "general",
        slots: ["R0082", "R0060", "R0045"],
        tip: "모데카이저 오른쪽에 소환 효과가 좋은 아군을 두고 공격하세요. 타락한 별 조각으로 그 아군을 처치해 능력치와 키워드를 흡수한 뒤 모데카이저의 효과로 그대로 부활시킬 수 있습니다.",
      },
      {
        adventures: ["zoe"],
        zoeTip: "저비용 아군으로 모데카이저의 비용을 줄이세요. 소환하면 차원문 친구들이 만든 고비용 유닛 둘을 할인된 비용으로 내서 포로를 막을 수 있습니다.",
        title: "별벼림 건틀릿 / 그림자의 사도",
        condition: "유물 슬롯 3개",
        priority: "general",
        additionalSources: [zoeSource(1, 3, 474)],
        slots: ["R0082", "R0060", "R0066"],
        tip: "아군을 미리 펼쳐 두면 그림자의 사도 효과로 모데카이저의 비용을 크게 줄일 수 있습니다. 다만 사용 시 다른 모든 아군에게 피해를 3 입히므로 수비할 유닛이 한꺼번에 사라지지 않게 체력과 부활 자리를 확인하세요.",
      },
      {
        title: "별벼림 건틀릿 / 속임수 덱 / 사기 주사위",
        adventures: ["zoe"],
        zoeEvidence: "guide",
        condition: "10성 조이 모험",
        priority: "adventure",
        slots: ["R0082", "R0116", "R0115"],
        communitySources: [zoePost(681152)],
        tip: "사기 주사위로 능력을 다시 받아 진화를 노리세요. 덱이 30장이 되면 속임수 덱이 모든 아군에게 +1|+1을 주니 상점에서 초반에 쓸 유닛을 보충하세요.",
      },
    ],
    powers: [
      pickPower(
        "P0069",
        "2성 효과로 부활한 아군에 +2|+0이 붙어 공격력 5 이상 조건을 쉽게 채우며, 되살아날 때마다 적을 타격해 사망 횟수와 필드 정리를 동시에 챙깁니다.",
        true,
      ),
      pickPower(
        "P0074",
        "매 턴 처음 사용하는 유닛이나 주문을 한 번 더 복사해 희생할 아군과 소환 효과를 두 배로 늘립니다.",
        true,
      ),
      pickPower(
        "P0075",
        "고비용인 모데카이저와 핵심 주문을 빠르게 꺼낼 수 있게 마나 보석을 매 라운드 늘려 줍니다.",
        true,
      ),
      pickPower(
        "P0062",
        "모데카이저를 낼 때 하루살이 복사본을 함께 소환해 부활 연계를 즉시 한 번 더 굴릴 수 있습니다.",
      ),
      pickPower(
        "P0067",
        "시작 마나를 늘려 모데카이저가 전장에 나오는 타이밍을 앞당깁니다.",
      ),
      pickPower(
        "P0112",
        "매 라운드 결집해 1성 불멸 부여와 공격 시 흡수 효과를 더 자주 발동시킵니다.",
      ),
    ],
    powersNote:
      "아군을 자동으로 소환하는 능력이나 하루살이 복사본을 지나치게 많이 넣는 조합에서는 전장 6칸이 먼저 차 부활할 아군이 사라질 수 있습니다.",
    powerRefs: [sources.riotPowers],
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
