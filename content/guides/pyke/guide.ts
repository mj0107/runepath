import { zoePost, zoeSource } from "@/content/adventures/zoe-source";
import { edition } from "../edition";
import powerGlossary from "@/content/glossary/powers.generated.json";
import type { PowerPick } from "../types";
import { sources } from "@/content/sources";
import wiki from "@/content/sources/wiki/pyke.json";
import relicGuide from "@/content/sources/runeterra-relics/pyke.json";
import regional from "@/content/sources/dcinside/680511.json";

const glossary = powerGlossary as Record<string, { name: string; effect: string; rarity: string }>;
const pickPower = (id: string, note: string, core = false): PowerPick => {
  const entry = glossary[id];
  return { id, name: entry?.name ?? id, effect: entry?.effect ?? "", rarity: entry?.rarity as PowerPick["rarity"], note, ...(core ? { core: true } : {}) };
};

export default edition(
  {
    revision: { version: "1.2.4", patch: "7.12", reviewedAt: "2026-12-28" },
    overview: {
      headline: "첫 공격 전에 덱 위를 확인하세요",
      intro:
        "예언으로 잠복 카드를 덱 맨 위에 놓고 매 라운드 공격해 파이크의 공격력을 키우세요.",
      win: "아군 파이크가 피해를 15 이상 입히면 레벨 업합니다. 이후 파이크가 적을 처치할 때마다 최약인 적을 연달아 타격해 전장을 정리하기 쉬워집니다.",
    },
    tactics: [
      [
        "첫 손패",
        "새끼상어와 붉은지느러미 망치주둥이를 우선 남겨 초반 공격과 약점 노출을 준비하세요. 피 묻은 미끼는 덱 맨 위에 칼날턱 무리를 올려 잠복 발동을 확정하는 데 유용합니다.",
      ],
      [
        "모험 중 선택",
        "잠복이 없는 카드를 많이 집으면 첫 공격에서 성장이 끊기기 쉽습니다.",
      ],
    ],
    growth: [
      [
        "2성 유령의 물건",
        "시작 마나가 1 늘고 공격 토큰을 받은 라운드마다 하루살이 새끼상어가 자동으로 소환됩니다. 손에 1비용 유닛이 없어도 첫 라운드부터 바로 공격해 잠복을 발동할 수 있습니다.",
      ],
      [
        "3성 심연의 힘 II",
        "잠복의 추가 강화가 1성의 +0|+1에서 +1|+1로 올라갑니다. 기본 잠복 효과까지 더해 공격력이 훨씬 빠르게 쌓이므로 파이크의 레벨 업과 적 정리가 수월해집니다.",
      ],
    ],
    builds: [
      {
        adventures: ["zoe"],
        zoeEvidence: "guide",
        zoeTip: "상점에서 카드를 사 속임수 덱을 키우며 주문 방어막과 압도로 매 라운드 잠복 공격을 넣고, 적이 모이면 파이크를 내 연쇄 타격으로 정리하세요.",
        title: "내면의 야수 / 속임수 덱",
        condition: "6성 추천 / 유물 슬롯 3개",
        priority: "consensus",
        additionalSources: [zoeSource(2, 6, 564), zoePost(677810), regional],
        stage: { star: 6, reason: "잠복으로 추종자를 바로 소환할 수 있습니다. 파이크가 손에 없어도 내면의 야수와 칠흑의 방패로 공격에 나선 아군을 강화할 수 있습니다." },
        slots: ["R0080", "R0116", "R0114"],
        tip: "카드 뽑기가 끝난 뒤 예언으로 덱 맨 위를 잠복 카드로 맞추세요. 속임수 덱으로 능력치를 보태고 내면의 야수의 압도로 방어를 뚫으면 적 넥서스에 큰 피해를 줄 수 있습니다.",
      },
      {
        title: "사악한 수확 / 공허 태생 껍질",
        adventures: ["zoe"],
        zoeEvidence: "guide",
        condition: "10성 조이 모험",
        priority: "adventure",
        additionalSources: [zoeSource(1, 4, 554)],
        slots: ["R0090", "R0049", "R0040"],
        tip: "사악한 수확의 광역 피해 3으로 적 체력을 먼저 깎아 두세요. 이어서 추적자의 검의 소환 타격으로 처치할 적을 남기면 공허 태생 껍질의 키워드 흡수와 연쇄 처치가 자연스럽게 이어집니다.",
      },
      {
        title: "추적자의 검 / 내면의 야수",
        condition: "6성 이전 / 유물 슬롯 3개",
        priority: "general",
        stage: { star: 6, before: true, reason: "파이크가 직접 적을 처치할 기회를 만드세요. 추적자의 검 두 개로 소환 직후 두 번 타격해 레벨 업에 필요한 피해를 쌓습니다." },
        slots: ["R0040", "R0040", "R0080"],
        tip: "잠복으로 파이크의 공격력을 높인 뒤 적이 여럿 있을 때 소환하세요. 레벨 업한 파이크가 적을 처치하면 다음 적도 타격합니다.",
      },
    ],
    powers: [
      pickPower(
        "P0072",
        "비용 3 이하 아군이 모두 잠복자와 잠복을 얻어 모험 중 집은 저비용 유닛도 덱 맨 위에서 잠복 발동을 끊지 않습니다.",
        true,
      ),
      pickPower(
        "P0112",
        "매 라운드 공격 토큰을 받아 잠복을 쉬지 않고 발동하며 공격력을 빠르게 쌓습니다.",
        true,
      ),
      pickPower(
        "P0071",
        "잠복으로 불린 높은 공격력이 방어 유닛을 뚫고 적 넥서스에 그대로 들어갑니다.",
      ),
      pickPower(
        "P0078",
        "매 라운드 종료마다 모든 아군이 어디에 있든 +1|+1을 받아 파이크와 잠복 유닛의 전투력이 꾸준히 올라갑니다.",
      ),
    ],
    powersNote:
      "호시탐탐이 없는 상태에서는 잠복 키워드가 없는 카드를 너무 많이 집지 마세요. 덱 맨 위에 비잠복 카드가 올라오면 첫 공격의 잠복 발동이 끊겨 성장이 멈춥니다.",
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
