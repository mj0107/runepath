import { zoeSource } from "@/content/adventures/zoe-source";
import { edition } from "../edition";
import powerGlossary from "@/content/glossary/powers.generated.json";
import type { PowerPick } from "../types";
import { sources } from "@/content/sources";
import wiki from "@/content/sources/wiki/master-yi.json";
import relicGuide from "@/content/sources/runeterra-relics/master-yi.json";
import regional from "@/content/sources/dcinside/680509.json";

const glossary = powerGlossary as Record<string, { name: string; effect: string; rarity: string }>;
const pickPower = (id: string, note: string, core = false): PowerPick => {
  const entry = glossary[id];
  return { id, name: entry?.name ?? id, effect: entry?.effect ?? "", rarity: entry?.rarity as PowerPick["rarity"], note, ...(core ? { core: true } : {}) };
};

export default edition(
  {
    revision: { version: "1.1.4", patch: "7.12", reviewedAt: "2026-12-28" },
    overview: {
      headline: "강화 주문을 공격 직전까지 아끼세요",
      intro:
        "일회용이 아닌 주문으로 양면의 규율을 만들고 마스터 이의 공격력을 키워 선제공격으로 적을 끊는 덱입니다.",
      win: "아군 마스터 이가 피해를 12 이상 입히면 레벨 업합니다. 레벨 업 뒤에는 공격할 때마다 가장 약한 적을 즉시 타격해 전장을 정리하며 밀고 나갈 수 있습니다.",
    },
    tactics: [
      [
        "첫 손패",
        "넥서스 타격으로 주문을 만들어 주는 바스타야 제자와 소환 시 사전 준비를 가져오는 도란의 제자를 우선 남기세요. 1비용 즉발 주문 돌진은 1라운드부터 흐름 조건을 채우고 양면의 규율을 끌어내는 데 유용합니다.",
      ],
      [
        "운영 주의점",
        "상대에게 마나가 남아 있다면 양면의 규율로 공격력만 올리지 말고 체력 강화 선택지도 열어 두세요. 마스터 이가 적 주문에 처치되지 않아야 다음 라운드 흐름 효과를 이어 갈 수 있습니다.",
      ],
    ],
    growth: [
      [
        "2성 에마이",
        "시작 마나가 1 늘어 1라운드부터 2비용 마스터 이나 도란의 제자를 바로 소환할 수 있습니다. 흐름을 발동하면 라운드 시작 시 가장 강한 아군이 포착 불가를 얻어 안전하게 넥서스를 압박합니다.",
      ],
      [
        "3성 정신과 육체 II",
        "1성의 양면의 규율 생성 효과에 더해 흐름이 발동한 라운드 시작마다 모든 아군이 영구 +1|+1을 얻습니다. 주문을 두 장씩만 꾸준히 써도 전장 전체가 단단해져 마스터 이 혼자 버틸 부담이 크게 줄어듭니다.",
      ],
    ],
    builds: [
      {
        adventures: ["zoe"],
        zoeEvidence: "guide",
        zoeTip: "저렴해진 챔피언 주문과 양면의 규율에 비밀 기술을 얹어 공격력 10을 먼저 넘긴 뒤, 도전자로 변신 챔피언을 끌어와 선제공격으로 끊으세요.",
        title: "별에게 선택받은 자 / 메아리치는 영혼",
        condition: "유물 슬롯 3개",
        priority: "consensus",
        additionalSources: [zoeSource(1, 3, 442), regional],
        slots: ["R0058", "R0061", "R0085"],
        tip: "양면의 규율 같은 강화 주문을 마스터 이에게 몰아주면 비밀 기술과 별에게 선택받은 자의 운명 효과가 겹칩니다. 공격력이 빠르게 10을 넘어 압도와 재생까지 켜지므로 한 번의 공격으로 레벨 업을 노리기 좋습니다.",
      },
      {
        title: "이글거리는 광휘 / 비밀 기술",
        condition: "유물 슬롯 3개",
        priority: "general",
        slots: ["R0123", "R0085", "R0058"],
        tip: "이글거리는 광휘로 비용이 줄고 카드 뽑기가 붙은 주문을 연달아 사용하세요. 비밀 기술로 능력치 강화가 두 배로 들어가므로 마스터 이가 손에 없어도 다른 아군을 크게 키워 밀어붙일 수 있습니다.",
      },
    ],
    powers: [
      pickPower(
        "P0599",
        "라운드마다 주문당 한 번 손에 일회용 복사본을 생성해 양면의 규율과 강화 주문을 한 턴에 두 번씩 돌릴 수 있습니다.",
        true,
      ),
      pickPower(
        "P0113",
        "모든 주문의 비용이 1 줄어 일회용 양면의 규율을 0비용으로 쓰고 매 라운드 흐름 조건을 쉽게 채울 수 있습니다.",
        true,
      ),
      pickPower(
        "P0180",
        "주문을 쓸 때마다 주문 마나를 1 회복해 저비용 주문을 연달아 사용하며 마스터 이의 공격력을 빠르게 끌어올립니다.",
        true,
      ),
      pickPower(
        "P0074",
        "매 턴 처음 쓰는 카드를 복사해 핵심 강화 주문이나 마스터 이 본체를 한 번 더 확보하기 좋습니다.",
      ),
      pickPower(
        "P0381",
        "라운드마다 처음 쓰는 주문의 비용을 10 줄여 고비용 주문도 부담 없이 꺼내고 흐름을 바로 켤 수 있습니다.",
      ),
      pickPower(
        "P0212",
        "아군에게 단일 대상 주문을 쓸 때 가장 강한 아군에게도 똑같이 적용돼 마스터 이의 화력을 두 배로 키우기 좋습니다.",
      ),
    ],
    tooltipPowers: [
      { id: "P0040", ...powerGlossary.P0040 },
      { id: "P0485", ...powerGlossary.P0485 },
    ],
    powersNote:
      "일회용 주문만 잔뜩 늘리면 양면의 규율 생성 조건(일회용이 아닌 주문)을 채우기 어려워집니다. 페트리사이트의 존재감처럼 주문 비용을 고정하는 능력이나 뜻밖의 탄생처럼 생성 카드 비용을 올리는 능력은 피하세요.",
    powerRefs: [sources.riotPowers],
  },
  {
    wiki,
    relicGuide,
    regional,
    cardSet: {
      title: "Data Dragon 카드",
      url: "https://dd.b.pvp.net/7_12_0/set6cde/ko_kr/data/set6cde-ko_kr.json",
    },
  },
);
