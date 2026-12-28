import { zoePost, zoeSource } from "@/content/adventures/zoe-source";
import { edition } from "../edition";
import powerGlossary from "@/content/glossary/powers.generated.json";
import type { PowerPick } from "../types";
import { sources } from "@/content/sources";
import wiki from "@/content/sources/wiki/volibear.json";
import relicGuide from "@/content/sources/runeterra-relics/volibear.json";
import regional from "@/content/sources/dcinside/652161.json";

const glossary = powerGlossary as Record<string, { name: string; effect: string; rarity: string }>;
const pickPower = (id: string, note: string, core = false): PowerPick => {
  const entry = glossary[id];
  return { id, name: entry?.name ?? id, effect: entry?.effect ?? "", rarity: entry?.rarity as PowerPick["rarity"], note, ...(core ? { core: true } : {}) };
};

export default edition(
  {
    revision: { version: "1.1.4", patch: "7.12", reviewedAt: "2026-12-28" },
    powers: [
      pickPower("P0069", "2성 효과와 겹쳐 거대 유닛을 낼 때마다 최약인 적을 두 번 타격해 폭풍의 인장과 50 피해 조건을 빠르게 채웁니다.", true),
      pickPower("P0327", "공격력·체력·비용이 8인 유닛을 +8|+8로 키워 소환 즉시 타격 피해량과 전장 장악력을 크게 끌어올립니다.", true),
      pickPower("P0601", "볼리베어나 대형 아군을 낼 때 모든 적에게 광역 피해나 타격을 넣어 50 피해 레벨 업 조건을 단숨에 채우기 좋습니다."),
      pickPower("P0083", "볼리베어의 스킬과 소환 타격으로 적 공격력을 깎아 초반 교전과 처치 각을 안전하게 만듭니다."),
    ],
    powersNote: "볼리베어보다 먼저 다른 거대 유닛을 소환하면 모아 둔 폭풍의 인장이 소모됩니다. 타격·강화 능력은 거대 유닛을 내는 순서에 맞춰 활용하세요.",
    powerRefs: [sources.riotPowers],
    overview: {
      headline: "첫 처치로 폭풍의 인장을 모으세요",
      intro:
        "초반 유닛으로 교전해 폭풍의 인장을 쌓고 비용이 줄어든 볼리베어로 적 유닛을 정리하세요.",
      win: "피해를 50 이상 입힌 상태로 라운드가 끝나면 볼리베어가 레벨 업합니다. 레벨 업하면 공격할 때도 무자비한 폭풍이 3번 발동하고 다른 모든 아군이 압도를 얻습니다.",
    },
    tactics: [
      [
        "첫 손패",
        "흉터 없는 약탈자로 초반 교전을 버티며 처치 각을 만들고 얼음계곡 궁수로 상대 핵심 유닛을 동상에 걸어 안전하게 교환하세요. 급속 냉각은 비용이 3인 즉발 주문이라 상대가 초반부터 큰 유닛으로 밀어붙일 때만 남기는 편이 좋습니다.",
      ],
      [
        "운영 주의점",
        "볼리베어보다 먼저 다른 거대 유닛을 내면 모아 둔 폭풍의 인장이 그쪽에 소모됩니다. 볼리베어를 내고 싶다면 거대 유닛을 내는 순서를 먼저 확인하세요.",
      ],
    ],
    growth: [
      [
        "2성 천공 분열",
        "시작 마나가 1 늘어나 초반 교환을 걸기가 편해지고 거대 아군을 소환할 때마다 최약인 적을 즉시 타격합니다. 볼리베어가 나오자마자 적을 자르며 폭풍의 인장과 50 피해 조건을 함께 채울 수 있습니다.",
      ],
      [
        "3성 지면 아래의 천둥 II",
        "유닛을 살해할 때 소환되는 폭풍의 인장이 1성의 1개에서 3성의 2개로 늘어납니다. 초반에 유닛 한두 기만 정리해도 거대 유닛 비용이 크게 깎여 볼리베어 합류 시점이 훨씬 앞당겨집니다.",
      ],
    ],
    builds: [
      {
        title: "별벼림 건틀릿 / 차원문 친구들",
        condition: "유물 슬롯 3개",
        priority: "general",
        slots: ["R0082", "R0066", "R0060"],
        tip: "별벼림 건틀릿의 시작 마나와 그림자의 사도의 비용 감소로 볼리베어를 일찍 소환하세요. 그림자의 사도가 입히는 아군 전체 피해 3을 버틸 유닛이나 차원문 친구들로 얻은 대형 유닛으로 전장을 지키기 좋습니다.",
      },
      {
        adventures: ["zoe"],
        zoeEvidence: "guide",
        zoeTip: "포로를 처치해 폭풍의 인장을 쌓으세요. 공격력 10 이상인 볼리베어를 손에서 내면 정지 명령으로 최강인 적에게 도전하고 차원문 친구들로 얻은 유닛을 이어 낼 수 있습니다.",
        title: "정지 명령 / 별벼림 건틀릿",
        condition: "유물 슬롯 3개",
        priority: "consensus",
        additionalSources: [regional, zoePost(682887), zoePost(677810)],
        slots: ["R0108", "R0082", "R0066"],
        tip: "별벼림 건틀릿의 시작 마나로 초반부터 폭풍의 인장을 빠르게 쌓아 볼리베어를 일찍 소환하세요. 소환 즉시 정지 명령의 자유 공격으로 최강인 적을 정리하고 차원문 친구들로 얻은 대형 유닛까지 이어 낼 수 있습니다.",
      },
      {
        title: "별벼림 건틀릿 / 차원문 친구들 / 속임수 덱",
        adventures: ["zoe"],
        zoeEvidence: "guide",
        condition: "10성 조이 모험",
        priority: "adventure",
        slots: ["R0082", "R0066", "R0116"],
        communitySources: [zoeSource(3, 6, 900), { title: "RuneterraRelics", url: "https://runeterrarelics.com/champions/volibear/#build-zoe-adventure-specialist" }],
        tip: "포로를 처치해 폭풍의 인장을 모으고 볼리베어를 일찍 내세요. 차원문 친구들로 받은 유닛 둘은 비용이 크게 줄어 같은 라운드에 수비를 보강하기 좋습니다.",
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
