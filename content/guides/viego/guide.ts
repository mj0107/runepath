import { zoePost, zoeSource } from "@/content/adventures/zoe-source";
import { edition } from "../edition";
import wiki from "@/content/sources/wiki/viego.json";
import relicGuide from "@/content/sources/runeterra-relics/viego.json";
import regional from "@/content/sources/dcinside/652162.json";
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
    revision: { version: "1.1.5", patch: "7.12", reviewedAt: "2026-12-28" },
    overview: {
      headline: "양쪽 전장에서 처치를 따로 챙기세요",
      intro:
        "아군 희생과 적 처치를 같은 라운드에 준비해 잠식하는 안개를 빠르게 키우세요.",
      win: "비에고가 소환된 상태에서 사망한 아군의 공격력 합이 20 이상이 되면 레벨 업합니다. 레벨 업하면 라운드 시작마다 최강인 적을 빼앗거나 챔피언이면 바로 처치합니다.",
    },
    tactics: [
      [
        "첫 손패",
        "불운한 귀족과 흐릿한 우상을 남겨 초반에 희생할 아군을 준비하고 공포의 형체로 첫 라운드부터 잠식하는 안개를 꺼내세요. 초반부터 안개 능력치를 쌓아 두면 비에고 소환 시점이 크게 빨라집니다.",
      ],
      [
        "운영 주의점",
        "공격력이 오른 잠식하는 안개가 라운드 끝에 사라지기 전에 비에고를 전장에 내야 레벨 업 조건에 반영됩니다.",
      ],
    ],
    growth: [
      [
        "2성 안개의 길",
        "시작 마나가 1 늘어나고 공격력이 4 이상인 아군이 사망할 때마다 손에 든 공격력 4 이상 아군의 비용이 1 줄어듭니다. 잠식하는 안개의 공격력이 4 이상으로 올라가면 비에고와 핵심 유닛을 훨씬 싸게 낼 수 있습니다.",
      ],
      [
        "3성 안개 너머로 II",
        "1성에서는 아군을 살해할 때만 잠식하는 안개가 나오지만 3성에서는 적을 살해할 때도 라운드당 한 번 더 소환됩니다. 매 라운드 안개가 두 번씩 쌓여 비에고의 공격력과 비용 감소 속도가 눈에 띄게 빨라집니다.",
      ],
    ],
    builds: [
      {
        adventures: ["zoe"],
        zoeEvidence: "guides",
        zoeTip: "초반 아군으로 비에고 비용을 줄여 내고 공격할 때 유령 가위로 잠식하는 안개를 복사해 빠르게 키우세요. 커진 안개로 매 라운드 포로부터 교환해 적 챔피언 증원을 막으세요.",
        title: "별벼림 건틀릿 / 유령 가위",
        condition: "유물 슬롯 3개",
        priority: "general",
        additionalSources: [zoeSource(3, 6, 851), zoePost(682887), { title: "YouTube", url: "https://www.youtube.com/watch?v=5PZ6WbFnl2Y" }],
        slots: ["R0082", "R0092", "R0060"],
        tip: "별벼림 건틀릿의 시작 마나와 그림자의 사도의 비용 감소로 비에고를 일찍 소환하세요. 공격할 때 유령 가위로 잠식하는 안개를 복사하면 안개 소환 횟수가 한 번 더 늘어납니다.",
      },
      {
        title: "타락한 별 조각 / 추적자의 검",
        condition: "3성 추천 / 유물 슬롯 3개",
        stage: { star: 4, before: true, reason: "3성에서는 트롤 왕의 왕관으로 모든 아군에게 압도를 주세요. 4성 파괴를 찍으면 같은 효과를 얻으니 왕관을 빼도 됩니다." },
        priority: "accessible",
        slots: ["R0045", "R0040", "R0025"],
        tip: "라운드 끝에 사라질 잠식하는 안개를 비에고 오른쪽에 두고 공격해 타락한 별 조각으로 능력치를 흡수하세요. 추적자의 검으로 소환 직후 적을 정리하고 트롤 왕의 왕관 압도로 적 넥서스까지 뚫을 수 있습니다.",
      },
    ],
    powers: [
      pickPower(
        "P0069",
        "잠식하는 안개와 비에고가 공격력 5 이상으로 소환될 때마다 최약인 적을 타격해 전장을 빠르게 정리하고 처치 조건까지 채웁니다.",
        true,
      ),
      pickPower(
        "P0074",
        "매 턴 처음 내는 비에고나 잠식하는 안개 생성 카드를 복사해 안개 성장과 비용 감소를 두 배 속도로 끌어올립니다.",
        true,
      ),
      pickPower(
        "P0062",
        "비에고를 소환할 때 하루살이 복사본이 함께 나와 안개 소환과 레벨 업을 한 턴에 크게 앞당깁니다.",
      ),
      pickPower(
        "P0071",
        "커진 잠식하는 안개와 비에고의 공격력이 그대로 적 넥서스로 들어가 마무리 힘이 크게 올라갑니다.",
      ),
      pickPower(
        "P0111",
        "매 라운드 주문 마나를 회복해 아군 희생·처치 주문을 부담 없이 굴릴 수 있습니다.",
      ),
      pickPower(
        "P0116",
        "소환할 때마다 무작위 키워드가 붙어 비에고와 안개가 생존·압박 수단을 동시에 얻습니다.",
      ),
    ],
    powersNote:
      "아군 소환이나 처치 시 전장이 가득 차면 잠식하는 안개가 잘릴 수 있으니, 빈자리를 한 칸 이상 남겨 둔 상태에서 소환·복사 효과를 쓰세요.",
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
