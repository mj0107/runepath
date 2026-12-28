import { zoePost, zoeSource } from "@/content/adventures/zoe-source";
import { edition } from "../edition";
import powerGlossary from "@/content/glossary/powers.generated.json";
import type { PowerPick } from "../types";
import { sources } from "@/content/sources";
import wiki from "@/content/sources/wiki/kaisa.json";
import relicGuide from "@/content/sources/runeterra-relics/kaisa.json";
import regional from "@/content/sources/dcinside/680513.json";

const glossary = powerGlossary as Record<string, { name: string; effect: string; rarity: string }>;
const pickPower = (id: string, note: string, core = false): PowerPick => {
  const entry = glossary[id];
  return { id, name: entry?.name ?? id, effect: entry?.effect ?? "", rarity: entry?.rarity as PowerPick["rarity"], note, ...(core ? { core: true } : {}) };
};

export default edition(
  {
    revision: { version: "1.2.5", patch: "7.12", reviewedAt: "2026-12-28" },
    overview: {
      headline: "서로 다른 키워드를 모으세요",
      intro:
        "카이사에게 없는 키워드를 지닌 아군을 골라 두 번째 피부로 옮기고 공격하세요.",
      win: "서로 다른 이로운 키워드 6개 이상을 모아 진화하면 카이사가 레벨 업합니다. 레벨 업 뒤에는 공격할 때마다 카이사가 가진 이로운 키워드 수만큼 체력이 가장 낮은 적과 적 넥서스에 피해를 1씩 연속으로 입힙니다.",
    },
    tactics: [
      [
        "첫 손패",
        "손에서 매 라운드 새 키워드로 바뀌는 1비용 공허충과 예언으로 원하는 카드를 찾을 수 있는 2비용 야망에 찬 점복술사를 우선 남기세요. 적 공격력을 2 깎고 약점 노출을 거는 1비용 즉발 주문 탈진도 초반 교환을 유리하게 만드는 데 좋습니다.",
      ],
      [
        "모험 중 선택",
        "같은 키워드가 겹치면 진화가 늦어집니다. 보상에서 없는 키워드를 채우세요.",
      ],
    ],
    growth: [
      [
        "2성 공허의 손길",
        "시작 마나가 1 늘어 5비용 카이사 소환과 초반 키워드 아군 전개가 빨라집니다. 이로운 키워드가 3개 이상인 아군에게 +2|+2가 붙어 진화 전에도 전장 싸움에서 쉽게 밀리지 않습니다.",
      ],
      [
        "3성 사냥감에서 포식자로 II",
        "1성에서는 공격 토큰이 있는 라운드에만 최강인 아군에게 키워드가 붙지만 3성에서는 라운드가 시작할 때마다 무작위 이로운 키워드를 얻습니다. 키워드가 두 배 빠르게 쌓여 진화와 카이사 레벨 업이 훨씬 앞당겨집니다.",
      ],
    ],
    builds: [
      {
        title: "완전한 채비 / 여왕의 포옹",
        condition: "6성 추천 / 유물 슬롯 3개",
        stage: { star: 6, reason: "두 번째 피부로 카이사의 키워드를 아군에게도 줄 수 있습니다. 완전한 채비와 여왕의 포옹으로 나눠 줄 키워드를 늘리세요." },
        priority: "general",
        slots: ["R0089", "R0150"],
        choices: [{ pick: 1, options: ["R0125", "R0050"] }],
        tip: "지원 챔피언에게 정찰을 주는 별을 아직 찍지 않았다면 완성형 마공학 핵 대신 돌풍을 추천합니다. 공격할 아군에게 두 번째 피부를 써서 이번 라운드에 카이사의 키워드를 넘겨주세요.",
      },
      {
        title: "루덴의 폭풍 / 루덴의 폭풍",
        condition: "6성 이전 / 유물 슬롯 3개",
        stage: { star: 6, before: true, reason: "루덴의 폭풍을 두 개 장착하면 카이사의 공격 스킬이 적중할 때마다 피해가 2 늘어납니다." },
        priority: "accessible",
        slots: ["R0017", "R0017", "R0089"],
        tip: "완전한 채비와 두 번째 피부로 카이사의 이로운 키워드 수를 먼저 늘리세요. 키워드가 많을수록 카이사가 공격할 때 투사체를 더 많이 발사합니다.",
      },
      {
        title: "완성형 마공학 핵 / 별에게 선택받은 자 / 여왕의 포옹",
        adventures: ["zoe"],
        condition: "10성 조이 모험",
        priority: "adventure",
        slots: ["R0125", "R0058", "R0150"],
        communitySources: [zoeSource(2, 6, 345)],
        tip: "마공학 핵 업그레이드와 두 번째 피부로 카이사 공격력을 10 넘긴 뒤 도전자로 포로를 끌어와 정리하고, 공격 스킬로 남은 적을 마무리하세요.",
      },
      {
        title: "완전한 채비 / 완성형 마공학 핵 / 돌풍",
        adventures: ["zoe"],
        zoeEvidence: "guide",
        condition: "10성 조이 모험",
        priority: "adventure",
        slots: ["R0089", "R0125", "R0050"],
        communitySources: [zoePost(682887)],
        tip: "매 라운드 마공학 핵 업그레이드로 부족한 키워드를 채워 진화를 활성화하세요. 카이사가 레벨 업하면 정찰로 먼저 공격해 공격 스킬을 한 라운드에 두 번 쓰세요.",
      },
    ],
    powers: [
      pickPower("P0444", "레벨 업한 카이사의 공격 스킬이 한 발마다 두 배의 피해를 줍니다. 키워드를 모아 발사 횟수도 늘리세요."),
      pickPower(
        "P0090",
        "카이사 덱은 아군마다 이로운 키워드를 여러 개 쌓아 올리는 구조라 키워드당 +1|+1이 곧장 막대한 능력치가 됩니다.",
        true,
      ),
      pickPower(
        "P0115",
        "아군을 소환할 때마다 키워드가 전장 전체로 퍼져 진화 조건을 단숨에 채우고 2성 공허의 손길 보너스도 모두 함께 받습니다.",
        true,
      ),
      pickPower(
        "P0116",
        "소환할 때마다 무작위 키워드가 붙어 서로 다른 키워드 6개를 모으는 속도가 크게 빨라집니다.",
        true,
      ),
      pickPower(
        "P0118",
        "두 번째 피부 같은 단일 대상 주문을 쓸 때 최약인 아군에게도 키워드가 함께 옮겨가 전장 전체가 빠르게 강해집니다.",
      ),
    ],
    powersNote:
      "이미 카이사나 전장에 있는 키워드와 겹치는 효과보다는 서로 다른 키워드를 새로 채워 주는 능력과 소환 시 키워드를 퍼뜨리는 능력을 우선하세요.",
    powerRefs: [sources.riotPowers],
  },
  {
    wiki,
    relicGuide,
    regional,
    cardSet: {
      title: "Data Dragon 카드",
      url: "https://dd.b.pvp.net/7_12_0/set6/ko_kr/data/set6-ko_kr.json",
    },
  },
);
