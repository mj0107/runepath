import { zoePost, zoeSource } from "@/content/adventures/zoe-source";
import { edition } from "../edition";
import powerGlossary from "@/content/glossary/powers.generated.json";
import type { PowerPick } from "../types";
import { sources } from "@/content/sources";
import wiki from "@/content/sources/wiki/warwick.json";
import relicGuide from "@/content/sources/runeterra-relics/warwick.json";
import regional from "@/content/sources/dcinside/680510.json";

const glossary = powerGlossary as Record<string, { name: string; effect: string; rarity: string }>;
const pickPower = (id: string, note: string, core = false): PowerPick => {
  const entry = glossary[id];
  return { id, name: entry?.name ?? id, effect: entry?.effect ?? "", rarity: entry?.rarity as PowerPick["rarity"], note, ...(core ? { core: true } : {}) };
};

export default edition(
  {
    revision: { version: "1.1.6", patch: "7.12", reviewedAt: "2026-12-28" },
    overview: {
      headline: "작은 피해를 여러 번 주세요",
      intro:
        "광역 피해로 타격 횟수를 빠르게 채우고 체력이 깎인 적부터 워윅으로 정리하세요.",
      win: "이 게임에서 피해를 12번 이상 입히면 워윅이 레벨 업합니다. 레벨 업하면 선제공격을 얻고 매 라운드 종료마다 피해를 입은 무작위 적을 자동으로 타격합니다.",
    },
    tactics: [
      [
        "첫 손패",
        "화학공학 바늘코와 파괴단 신참을 우선 남겨 초반 공격마다 피해 횟수를 안정적으로 누적하세요. 신난다!는 비용이 3이고 카드 1장을 버려야 해 초반부터 굳이 남길 필요는 없습니다.",
      ],
      [
        "운영 주의점",
        "적이 하나뿐일 때 광역 피해 주문을 쓰면 피해 횟수가 적게 쌓여 아군 강화 시점이 늦어집니다.",
      ],
    ],
    growth: [
      [
        "2성 원시의 포효",
        "시작 마나가 1 늘어나 초반부터 워윅과 저비용 유닛을 함께 전개하기 쉽습니다. 매 라운드 시작마다 피의 사냥을 얻거나 이미 들고 있으면 비용이 1 줄어들어 피해 횟수를 꾸준히 보탤 수 있습니다.",
      ],
      [
        "3성 영원한 굶주림 II",
        "아군이 +1|+0을 얻는 기준이 1성의 피해 7번에서 3성의 피해 5번으로 줄어듭니다. 작은 피해를 여러 번 주는 덱 특성상 아군 공격력이 오르는 속도가 눈에 띄게 빨라집니다.",
      ],
    ],
    builds: [
      {
        title: "잔인한 실험 / 천상의 지팡이",
        condition: "6성 추천 / 유물 슬롯 3개",
        stage: { star: 6, reason: "잔인한 실험으로 워윅이 피해를 1 입은 뒤 적을 처치하면 체력을 회복합니다. 공격 토큰이 없을 때 그 라운드에 처음 회복하면 천상의 지팡이로 결집합니다." },
        priority: "general",
        slots: ["R0122", "R0153", "R0060"],
        tip: "잔인한 실험과 그림자의 사도의 소환 피해로 피해 횟수를 빠르게 채워 아군 공격력을 키우세요. 6성 처치 회복으로 워윅의 체력이 회복되면 천상의 지팡이의 결집이 발동해 추가 공격까지 이어 갈 수 있습니다.",
      },
      {
        title: "사악한 수확 / 서큐버스의 낙인",
        adventures: ["zoe"],
        zoeEvidence: "guide",
        condition: "10성 조이 모험",
        priority: "adventure",
        slots: ["R0090", "R0053", "R0122"],
        tip: "사악한 수확의 전체 3피해와 잔인한 실험으로 피해 횟수를 몰아 쌓고 체력이 낮은 적부터 정리하세요. 서큐버스의 낙인으로 만든 껍데기와 압도 아군을 보태면 워윅의 공격이 훨씬 강해집니다.",
      },
      {
        title: "사악한 수확 / 서큐버스의 낙인 / 공허 태생 껍질",
        adventures: ["zoe"],
        zoeEvidence: "guide",
        condition: "10성 조이 모험",
        priority: "consensus",
        slots: ["R0090", "R0053", "R0049"],
        communitySources: [zoeSource(3, 5, 916), zoePost(682887)],
        tip: "포로가 뒷줄을 채운 다음 워윅을 내세요. 사악한 수확으로 다른 모든 유닛에게 피해를 3 입힙니다. 포로가 챔피언으로 변하기 전에 처치해야 공허 태생 껍질로 키워드를 얻습니다.",
      },
    ],
    powers: [
      pickPower("P0444", "광역 주문으로 여러 적을 한 번에 처치할 때 좋습니다. 워윅의 레벨 업에 필요한 피해 횟수는 늘지 않습니다."),
      pickPower("P0083", "작은 피해를 여러 번 주는 덱 특성상 적 전체의 공격력을 빠르게 깎아 버티기 좋습니다.", true),
      pickPower("P0063", "유닛을 전개할 때마다 적 넥서스에 피해를 줘 워윅 레벨 업과 아군 강화 스택을 함께 쌓습니다.", true),
      pickPower("P0059", "피의 사냥 등 주문을 쓸 때마다 피해 횟수를 1회 더 보탤 수 있습니다."),
      pickPower("P0104", "매 라운드 무료로 얻는 일회용 단검으로 피해 횟수와 부상 적 조건을 손쉽게 채웁니다."),
      pickPower("P0000", "광역 피해 주문과 스킬의 화력을 올려 적 정리 속도를 높입니다."),
      pickPower("P0074", "매 턴 첫 카드를 복사해 피해 횟수와 전개 속도를 한 번에 끌어올립니다."),
    ],
    powersNote: "한 번에 큰 피해를 주는 능력보다 피해 횟수를 늘리는 능력을 우선 고르세요.",
    powerRefs: [sources.riotPowers],
  },
  {
    wiki,
    relicGuide,
    regional,
    cardSet: {
      title: "Data Dragon 카드",
      url: "https://dd.b.pvp.net/7_12_0/tpoc/ko_kr/data/tpoc-ko_kr.json",
    },
  },
);
