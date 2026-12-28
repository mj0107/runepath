import { zoePost, zoeSource } from "@/content/adventures/zoe-source";
import { edition } from "../edition";
import powerGlossary from "@/content/glossary/powers.generated.json";
import type { PowerPick } from "../types";
import { sources } from "@/content/sources";
import wiki from "@/content/sources/wiki/jinx.json";
import relicGuide from "@/content/sources/runeterra-relics/jinx.json";
import regional from "@/content/sources/dcinside/680510.json";

const glossary = powerGlossary as Record<string, { name: string; effect: string; rarity: string }>;
const pickPower = (id: string, note: string, core = false): PowerPick => {
  const entry = glossary[id];
  return { id, name: entry?.name ?? id, effect: entry?.effect ?? "", rarity: entry?.rarity as PowerPick["rarity"], note, ...(core ? { core: true } : {}) };
};

export default edition(
  {
    revision: { version: "1.1.5", patch: "7.12", reviewedAt: "2026-12-28" },
    overview: {
      headline: "버릴 카드도 피해로 계산하세요",
      intro:
        "값싼 카드 사용과 버리기를 이어 적 유닛을 정리하고 빈 손으로 징크스의 레벨 업을 노리세요.",
      win: "징크스가 전장에 있는 상태에서 손에 카드가 없으면 레벨 업합니다. 레벨 업하면 손에 초강력 초토화 로켓!이 들어오고 이후에도 매 라운드 손을 비울 때마다 로켓을 다시 얻을 수 있습니다.",
    },
    tactics: [
      [
        "첫 손패",
        "카드를 버리며 1장 뽑는 1비용 자운 부랑아와 버려져도 고철 바위 게를 소환하는 1비용 즉발 주문 임시방편을 함께 남기세요. 공격만으로 적 넥서스에 피해를 2 주는 2비용 파괴단 신참도 초반 약탈이나 압박에 잘 맞습니다.",
      ],
      ["운영 주의점", "버리기 전에 꼭 필요한 피해 주문은 먼저 쓰세요."],
    ],
    growth: [
      [
        "2성 난장판 벌이기",
        "시작 마나가 1 늘어 4비용 징크스를 더 일찍 소환해 손을 털어낼 수 있습니다. 챔피언이 레벨 업할 때 초강력 초토화 로켓! 1장이 추가로 생성되어 징크스 레벨 업과 동시에 로켓 두 장으로 적 전장과 넥서스를 몰아붙일 수 있습니다.",
      ],
      [
        "3성 죽기밖에 더하겠어? II",
        "카드를 사용하거나 버릴 때마다 적 넥서스에 피해를 1 주는 효과에 더해 무작위 적 유닛 하나에도 피해를 1 입힙니다. 손패를 털기만 해도 적 전장이 함께 정리되어 수비 부담이 크게 줄어듭니다.",
      ],
    ],
    powers: [
      pickPower("P0444", "빵야빵야로 체력이 높은 적을 처치하고 초강력 초토화 로켓!으로 적 넥서스를 마무리하세요."),
      pickPower(
        "P0104",
        "매 라운드 일회용 단검이 생성되어 값싼 주문 사용이나 버리기로 3성 피해를 꾸준히 쌓을 수 있습니다.",
        true,
      ),
      pickPower(
        "P0105",
        "매 라운드 일회용 카드를 1장 더 뽑아 손패를 돌리고, 버린 카드의 복사본을 덱에 채워 줍니다.",
        true,
      ),
      pickPower(
        "P0326",
        "주문과 스킬 피해가 2 늘어 초강력 초토화 로켓!과 빵야빵야의 정리력이 크게 올라갑니다.",
      ),
      pickPower(
        "P0466",
        "3성 효과나 로켓으로 적을 전투 외 처치할 때마다 적 넥서스에 피해를 4 추가로 입힙니다.",
      ),
      pickPower(
        "P0074",
        "매 턴 처음 사용하는 카드를 복사해 징크스의 폭발적인 턴과 로켓 화력을 두 배로 키웁니다.",
      ),
    ],
    powersNote:
      "시작 마나나 카드 생성 위주의 능력과 잘 맞습니다. 다만 손패가 지나치게 불어나는 능력은 징크스를 낼 때 한꺼번에 버리지 못해 레벨 업이 늦어질 수 있습니다.",
    powerRefs: [sources.riotPowers],
    builds: [
      {
        title: "난폭한 말괄량이의 폭발력 / 킨드레드의 표식",
        condition: "유물 슬롯 3개",
        priority: "general",
        slots: ["R0036", "R0185", "R0065"],
        tip: "장전된 화약의 약탈로 비용을 줄인 뒤 손패가 많을 때 징크스를 소환하세요. 난폭한 말괄량이의 폭발력으로 손패를 전부 버려 빵야빵야와 3성 피해를 쏟아붓고 킨드레드의 표식으로 남은 적까지 정리하면 됩니다.",
      },
      {
        title: "루덴의 폭풍 / 역조 포대",
        condition: "유물 슬롯 3개",
        priority: "accessible",
        slots: ["R0017", "R0034", "R0034"],
        tip: "적 넥서스에 먼저 피해를 준 뒤 징크스를 내면 역조 포대 두 개의 포탄 세례가 연속으로 발동합니다. 루덴의 폭풍까지 더해져 모든 포탄과 주문 피해가 1씩 늘어납니다.",
      },
      {
        title: "천벌자리의 보물 / 난폭한 말괄량이의 폭발력 / 수호 천사",
        adventures: ["zoe"],
        zoeEvidence: "video",
        condition: "10성 조이 모험",
        priority: "adventure",
        slots: ["R0012", "R0036", "R0007"],
        communitySources: [zoeSource(3, 3, 312), { title: "YouTube", url: "https://www.youtube.com/watch?v=rLzpYIDLLv4" }],
        tip: "다시 받기로 완벽해를 찾아 빵야빵야의 피해를 높이세요. 최종전 첫 라운드에는 약탈 비용 감소를 기대하기 어려우니 징크스를 낼 마나를 남겨 두세요.",
      },
      {
        title: "그림자의 사도 / 난폭한 말괄량이의 폭발력 / 수호 천사",
        adventures: ["zoe"],
        zoeEvidence: "guide",
        condition: "10성 조이 모험",
        priority: "adventure",
        slots: ["R0060", "R0036", "R0007"],
        communitySources: [zoePost(680510), zoePost(682887), zoeSource(1, 5, 315)],
        tip: "게임 시작에 아군을 소환하는 능력을 골라 징크스의 비용을 줄이세요. 불사로 한 번 부활하면 손에 남은 카드를 다시 버리고 빵야빵야를 얻어 포로를 정리할 수 있습니다.",
      },
    ],
  },
  {
    wiki,
    relicGuide,
    regional,
    cardSet: {
      title: "Data Dragon 카드",
      url: "https://dd.b.pvp.net/7_12_0/set1/ko_kr/data/set1-ko_kr.json",
    },
  },
);
