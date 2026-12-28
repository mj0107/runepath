import { zoePost, zoeSource } from "@/content/adventures/zoe-source";
import { edition } from "../edition";
import powerGlossary from "@/content/glossary/powers.generated.json";
import type { PowerPick } from "../types";
import { sources } from "@/content/sources";
import wiki from "@/content/sources/wiki/nasus.json";
import relicGuide from "@/content/sources/runeterra-relics/nasus.json";
import regional from "@/content/sources/dcinside/680513.json";

const glossary = powerGlossary as Record<string, { name: string; effect: string; rarity: string }>;
const pickPower = (id: string, note: string, core = false): PowerPick => {
  const entry = glossary[id];
  return { id, name: entry?.name ?? id, effect: entry?.effect ?? "", rarity: entry?.rarity as PowerPick["rarity"], note, ...(core ? { core: true } : {}) };
};

export default edition(
  {
    revision: { version: "1.1.5", patch: "7.12", reviewedAt: "2026-12-28" },
    overview: {
      headline: "체력이 낮은 적부터 직접 처치하세요",
      intro:
        "나서스는 살해 횟수를 쌓아 능력치를 키운 뒤 강하게 타격하는 챔피언입니다. 상대가 스스로 희생한 유닛은 내 살해 횟수에 포함되지 않습니다.",
      win: "나서스가 한 번의 타격으로 피해를 10 이상 입히면 2레벨로 오르고 모든 적의 공격력을 1 낮춥니다. 이후 태양 원판 복원까지 마치면 3레벨이 돼 모든 적에게 -3|-0을 걸고 전장 싸움을 유리하게 굳힙니다.",
    },
    tactics: [
      [
        "첫 손패",
        "1비용 바카이 사신을 우선 남기고 함께 쓸 탈진도 챙기세요. 공격 전에 체력이 낮은 적에게 탈진을 걸어 끌어오세요. 유닛을 살해할 때마다 바카이 사신의 공격력이 1씩 오릅니다.",
      ],
      [
        "운영 주의점",
        "탈진으로 적 공격력을 낮춰 아군이 살아남는 일방적인 교전을 만드세요. 6비용인 나서스만 첫 손패에 몰리면 초반에 살해 횟수를 쌓기 어려우니 저비용 유닛을 남기고 교체하는 편이 낫습니다.",
      ],
    ],
    growth: [
      [
        "2성 슈리마 보전",
        "시작 마나가 1 늘어 1라운드부터 태양 원판 수호병을 내거나 바카이 사신과 탈진을 함께 쓸 수 있습니다. 모든 적의 공격력이 1 줄고 약점 노출된 적은 3이나 떨어져 초반 교전에서 아군이 쉽게 살아남습니다.",
      ],
      [
        "3성 초월체의 축복 II",
        "라운드 종료 시 살해한 유닛당 최강 아군이 받는 강화가 +1|+1에서 +2|+2로 두 배 늘어납니다. 태양 원판 복원에 필요한 살해 횟수도 열에서 여덟으로 줄어 3레벨 나서스까지 훨씬 빠르게 도달합니다.",
      ],
    ],
    builds: [
      {
        title: "그림자의 사도 / 환술사의 문장",
        condition: "유물 슬롯 3개",
        priority: "general",
        slots: ["R0060", "R0011", "R0011"],
        tip: "전장에 아군이 많을 때 그림자의 사도로 나서스를 저렴하게 소환하세요. 사용 피해로 아군을 처치해 살해 횟수를 빠르게 채운 뒤 나서스가 10피해 타격으로 레벨 업하면 환술사의 문장 두 개로 비용 0 챔피언 주문을 두 장 얻을 수 있습니다.",
      },
      {
        title: "추적자의 검 / 추적자의 검",
        condition: "유물 슬롯 3개",
        priority: "accessible",
        slots: ["R0040", "R0040", "R0020"],
        tip: "추적자의 검 두 개로 적을 바로 처치할 수 있는 시점에 나서스를 소환하세요. 소환 즉시 연속 타격으로 살해 횟수와 능력치가 오르며 10피해 레벨 업까지 한 번에 연결하기 좋습니다.",
      },
      {
        title: "별에게 선택받은 자 / 그림자의 사도 / 사악한 수확",
        adventures: ["zoe"],
        condition: "10성 조이 모험",
        priority: "adventure",
        slots: ["R0058", "R0060", "R0090"],
        communitySources: [zoeSource(3, 6, 492)],
        tip: "포로가 찼을 때 아군을 깔고 나서스를 저렴하게 내 사악한 수확으로 포로를 쓸어 공격력 10을 채운 뒤, 도전자로 남은 챔피언을 끊으세요.",
      },
      {
        title: "메아리치는 영혼 / 이글거리는 광휘 / 심판의 저울",
        adventures: ["zoe"],
        zoeEvidence: "guide",
        condition: "10성 조이 모험",
        priority: "adventure",
        slots: ["R0061", "R0123", "R0127"],
        communitySources: [zoePost(681148)],
        tip: "포로와 강한 적 챔피언이 함께 있을 때 나서스를 손에서 사용하세요. 심판의 저울로 최약인 적과 최강인 적을 차례로 타격하니 포로를 처치해 다음 타격을 강화할 수 있습니다.",
      },
      {
        title: "사악한 수확 / 공허 태생 껍질 / 그림자의 사도",
        adventures: ["zoe"],
        zoeEvidence: "guideVideo",
        condition: "10성 조이 모험",
        priority: "adventure",
        slots: ["R0090", "R0049", "R0060"],
        communitySources: [zoeSource(2, 5, 496), { title: "RuneterraRelics", url: "https://runeterrarelics.com/champions/nasus/#build-zoe-sustain" }, { title: "YouTube", url: "https://www.youtube.com/watch?v=pMWjkXVPe6w" }],
        tip: "작은 아군을 먼저 내서 나서스의 비용을 줄이세요. 포로가 변신하기 전에 나서스를 내면 사악한 수확으로 처치한 포로의 키워드를 흡수할 수 있습니다.",
      },
    ],
    powers: [
      pickPower(
        "P0069",
        "살해 횟수로 공격력이 오른 아군이나 나서스를 소환할 때 최약 적을 바로 타격해 살해 횟수와 10피해 레벨 업을 앞당깁니다.",
        true,
      ),
      pickPower(
        "P0075",
        "매 라운드 마나 보석을 얻어 6비용 나서스를 훨씬 빠르게 내고 초반 살해 횟수를 쌓을 템포를 확보합니다.",
        true,
      ),
      pickPower(
        "P0078",
        "라운드 종료마다 모든 아군을 키워 2성·3성 살해 강화와 겹치면서 초반 교전을 안정적으로 넘기기 좋습니다.",
      ),
      pickPower(
        "P0090",
        "키워드당 능력치가 올라 압도나 공포 같은 키워드를 챙겼을 때 나서스의 타격 피해를 크게 끌어올립니다.",
      ),
      pickPower(
        "P0112",
        "매 라운드 결집해 살해 횟수로 크게 자란 나서스로 적 넥서스를 연속 압박할 수 있습니다.",
      ),
      pickPower(
        "P0083",
        "적에게 준 피해만큼 공격력을 깎아 2성 슈리마 보전과 함께 일방적인 교전을 만들기 쉽습니다.",
      ),
      pickPower(
        "P0055",
        "모든 적 공격력을 1 낮춰 2성 슈리마 보전과 중첩되며 초반 아군이 살해할 기회를 넓혀 줍니다.",
      ),
      pickPower(
        "P0071",
        "살해 횟수로 크게 키운 나서스의 타격 피해를 적 넥서스까지 그대로 밀어 넣을 수 있습니다.",
      ),
    ],
    powersNote:
      "상대가 스스로 희생한 유닛은 내 살해 횟수에 포함되지 않으므로, 직접 처치하거나 타격으로 정리하는 능력을 우선 고르세요.",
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
