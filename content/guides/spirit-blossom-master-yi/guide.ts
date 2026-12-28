import { zoePost, zoeSource } from "@/content/adventures/zoe-source";
import { edition } from "../edition";
import powerGlossary from "@/content/glossary/powers.generated.json";
import type { PowerPick } from "../types";
import { sources } from "@/content/sources";
import wiki from "@/content/sources/wiki/spirit-blossom-master-yi.json";
import relicGuide from "@/content/sources/runeterra-relics/spirit-blossom-master-yi.json";
import regional from "@/content/sources/dcinside/680516.json";

const glossary = powerGlossary as Record<string, { name: string; effect: string; rarity: string }>;
const pickPower = (id: string, note: string, core = false): PowerPick => {
  const entry = glossary[id];
  return { id, name: entry?.name ?? id, effect: entry?.effect ?? "", rarity: entry?.rarity as PowerPick["rarity"], note, ...(core ? { core: true } : {}) };
};

export default edition(
  {
    revision: { version: "1.1.4", patch: "7.12", reviewedAt: "2026-12-28" },
    overview: {
      headline: "아군만 지정하는 주문을 모으세요",
      intro:
        "저비용 강화 주문으로 생기 부여를 반복한 뒤 성장한 아군으로 공격하세요.",
      win: "아군을 대상으로 12회 지정하면 영혼의 꽃 마스터 이가 외로운 스승으로 레벨 업합니다. 레벨 업 뒤에는 공격 시 적이 있으면 타격하고 귀환해 다시 소환 효과를 노릴 수 있습니다.",
    },
    tactics: [
      [
        "첫 손패",
        "영혼의 구도자와 유체화를 우선 남겨 초반부터 아군 지정 주문으로 생기 부여를 발동하세요. 타락한 제자는 교환 뒤 최후의 숨결로 슬픔의 가르침을 손에 채워 주어 후속 전개에 도움이 됩니다.",
      ],
      [
        "운영 주의점",
        "아군과 적을 동시에 지정하는 주문은 아군만을 대상으로 지정하는 조건을 채우지 못합니다. 주문을 쓰기 전에 대상 범위를 먼저 확인하세요.",
      ],
    ],
    growth: [
      [
        "2성 지혜의 결실",
        "시작 마나가 1 늘어나고 매 라운드 처음 사용하는 주문마다 주문 마나를 1 회복합니다. 저비용 아군 지정 주문을 매 라운드 부담 없이 돌릴 수 있습니다.",
      ],
      [
        "3성 두 번째 가르침",
        "아군만을 대상으로 지정하는 주문의 생기 부여가 1성의 라운드당 1회 제한에서 매번 발동으로 바뀝니다. 한 라운드에 주문을 연달아 써서 전장을 빠르게 키우고 레벨 업 조건도 앞당기기 좋습니다.",
      ],
    ],
    builds: [
      {
        adventures: ["zoe"],
        zoeTip: "지휘봉으로 뽑은 추종자로 첫 공격을 막으세요. 하루살이 아군에게 능력치를 올려 주는 주문을 쓰면 비밀 기술과 영혼의 비밀이 함께 적용됩니다.",
        title: "비밀 기술 / 내면의 야수",
        condition: "유물 슬롯 3개",
        priority: "general",
        additionalSources: [zoeSource(4, 5, 669)],
        slots: ["R0085", "R0080", "R0098"],
        rune: { id: "P0891" },
        tip: "럭스의 찬란히 빛나는 지휘봉으로 초반 추종자를 확보한 뒤 비밀 기술로 아군 지정 주문의 능력치 증가를 두 배로 키우세요. 내면의 야수의 압도가 더해지면 상대 방어를 뚫고 넥서스에 큰 피해를 줄 수 있습니다.",
      },
      {
        title: "천벌자리의 보물 / 장전된 화약",
        condition: "유물 슬롯 3개",
        priority: "general",
        slots: ["R0012", "R0065", "R0012"],
        rune: { id: "P0059", required: true },
        tip: "먼저 적 넥서스에 피해를 입혀 천벌자리의 보물 두 개와 장전된 화약의 약탈 비용 감소를 모두 켜세요. 8비용인 영혼의 꽃 마스터 이를 2비용으로 싸게 내고 아낀 마나로 아군 강화 주문을 이어 쓰기 좋습니다.",
      },
      {
        title: "비밀 기술 / 칠흑의 방패 / 내면의 야수",
        adventures: ["zoe"],
        zoeEvidence: "guide",
        condition: "10성 조이 모험",
        priority: "adventure",
        slots: ["R0085", "R0114", "R0080"],
        communitySources: [zoePost(677810)],
        tip: "포로를 뚫을 아군 하나를 정해 그 아군만 지정하는 강화 주문을 쓰세요. 칠흑의 방패로 첫 제거 주문을 막고 압도로 남은 피해를 넥서스에 보내세요.",
      },
    ],
    powers: [
      pickPower("P0074", "3성부터는 아군만 지정하는 주문을 그 턴의 첫 카드로 쓰면 생기 부여가 두 번 발동합니다.", true),
      pickPower("P0075", "8비용인 영혼의 꽃 마스터 이를 빨리 꺼내고 남는 마나로 주문을 연달아 쓸 수 있습니다.", true),
      pickPower("P0599", "사용한 주문의 일회용 복사본이 손에 생겨 같은 아군 지정 주문을 한 라운드에 한 번 더 돌릴 수 있습니다."),
      pickPower("P0182", "주문을 쓸 때마다 주문 마나를 1 회복하고 네 번째 주문은 한 번 더 사용되어 연속 전개에 유리합니다."),
      pickPower("P0180", "주문 사용마다 주문 마나를 1 회복해 저비용 아군 지정 주문을 부담 없이 이어 쓸 수 있습니다."),
      pickPower("P0026", "라운드 첫 주문 비용을 주문 마나로 돌려받아 초반 전개와 강화 흐름이 부드럽습니다."),
    ],
    powersNote: "아군과 적을 동시에 지정하는 주문은 아군만을 대상으로 지정하는 조건을 채우지 못합니다. 주문 관련 능력을 고를 때는 대상 범위가 아군 전용인지 먼저 확인하세요.",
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
