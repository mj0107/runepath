import { edition } from "../edition";
import powerGlossary from "@/content/glossary/powers.generated.json";
import { sources } from "@/content/sources";
import type { PowerPick } from "../types";
import wiki from "@/content/sources/wiki/annie.json";
import relicGuide from "@/content/sources/runeterra-relics/annie.json";
import regional from "@/content/sources/dcinside/680508.json";

const powersById = powerGlossary as Record<
  string,
  { name: string; effect: string; rarity: string }
>;

const pickPower = (id: string, note: string, core = false): PowerPick => {
  const { name, effect, rarity } = powersById[id];
  return {
    id,
    name,
    effect,
    rarity: rarity as PowerPick["rarity"],
    note,
    ...(core && { core }),
  };
};

export default edition(
  {
    revision: { version: "1.1.3", patch: "7.12", reviewedAt: "2026-12-23" },
    overview: {
      headline: "공격 스킬로 적 방어 유닛을 먼저 끊으세요",
      intro:
        "애니를 앞자리에 두고 공격 스킬 피해로 적 방어 유닛을 잡을 수 있는지 먼저 계산하세요.",
      win: "애니가 전장에 있는 상태에서 신속이나 집중 주문 또는 스킬을 6번 사용하면 레벨 업하고 손에 티버 1장을 생성합니다. 레벨 업하면 공격 스킬 피해가 3으로 오르고 방어 유닛을 기절시킵니다.",
    },
    tactics: [
      [
        "첫 손패",
        "공격 스킬로 애니의 레벨 업 조건을 함께 채워 주는 군단 파괴 공작원과 방어 유닛 둘을 한 번에 깔아 주는 집거미를 우선 남기세요. 뜨거운 붕괴는 피해 1이라도 주면 대형 적을 처치할 수 있어 체력이 높은 상대에게 유용합니다.",
      ],
      [
        "운영 주의점",
        "애니의 공격 스킬만으로 잡히지 않는 방어 유닛은 추가 피해 주문이나 책략으로 먼저 마무리하세요. 방어 유닛이 스킬 단계에서 쓰러지면 피해가 적 넥서스로 그대로 들어갑니다.",
      ],
    ],
    growth: [
      [
        "2성 재미있는 장난",
        "시작 마나가 1 늘고 매 라운드 시작 시 손에 일회용 책략 1장이 생깁니다. 매 라운드 기절과 피해 수단이 보충돼 애니의 레벨 업과 공격 각을 잡기 훨씬 쉬워집니다.",
      ],
      [
        "3성 방화광 II",
        "주문과 스킬의 추가 피해가 1에서 2로 늘어납니다. 1비용 애니의 공격 스킬과 책략의 피해량이 크게 올라 저비용 카드만으로도 적 유닛을 깔끔하게 정리합니다.",
      ],
    ],
    builds: [
      {
        title: "운명의 덱 / 이글거리는 광휘",
        condition: "6성 추천 / 유물 슬롯 3개",
        stage: { star: 6, reason: "공격 전에 운명의 덱으로 얻은 주문을 써서 적을 약화시키세요. 공격할 때는 아군의 스킬이 두 번 발동합니다." },
        slots: ["R0134", "R0123", "R0144"],
        tip: "정서적 지원 곰으로 강화된 티버와 이글거리는 광휘의 생성 주문으로 전장을 넓히세요. 6성 어둠의 아이와 함께 공격 스킬이 있는 아군을 보내면 피해가 두 번씩 쌓입니다.",
      },
      {
        title: "메아리치는 영혼 / 쌍둥이 용사냥개",
        condition: "유물 슬롯 3개",
        slots: ["R0061", "R0120", "R0050"],
        tip: "돌풍의 정찰로 공격 기회를 늘리면 한 라운드에 애니의 스킬이 두 번 발동합니다. 두 번째 공격에서는 쌍둥이 용사냥개의 광역 피해까지 함께 터집니다.",
      },
    ],
    powers: [
      pickPower("P0444", "애니의 공격 스킬로 체력이 높은 방어 유닛도 전투 전에 처치할 수 있습니다."),
      pickPower(
        "P0104",
        "매 라운드 생기는 일회용 단검으로 주문·스킬 사용 횟수를 채워 애니 레벨 업을 앞당기고, 별의 힘 추가 피해와 겹쳐 저비용 정리를 돕습니다.",
        true,
      ),
      pickPower(
        "P0113",
        "모험에서 새로 얻은 주문과 책략의 비용이 줄어 한 라운드에 여러 번 주문과 스킬을 이어 쓸 수 있습니다.",
        true,
      ),
      pickPower(
        "P0326",
        "모든 주문과 스킬 피해가 2 늘어 애니의 공격 스킬과 저비용 피해 주문으로 적 방어 유닛을 훨씬 쉽게 끊어 냅니다.",
        true,
      ),
      pickPower(
        "P0111",
        "매 라운드 주문 마나를 채워 줘 저비용 유닛 전개와 책략·피해 주문 사용을 함께 가져가기 수월합니다.",
      ),
      pickPower(
        "P0683",
        "작은 스킬이나 단검 피해도 최소 4로 끌어올려 체력이 높은 방어 유닛을 한 번에 정리하기 좋습니다.",
      ),
      pickPower(
        "P0223",
        "직전에 쓴 핵심 피해 주문이나 저비용 주문을 다음 라운드에 다시 쓸 수 있어 레벨 업 조건을 꾸준히 채우기 좋습니다.",
      ),
      pickPower(
        "P0324",
        "저비용 주문을 자주 쓰는 애니 운영에서 모험 내내 넥서스 체력을 안정적으로 보충해 줍니다.",
      ),
    ],
    powersNote:
      "주문과 스킬의 피해량을 직접 대체하거나, 손패가 너무 많이 차 일회용 책략을 받지 못하는 효과는 피하세요. 손이 가득 차면 매 라운드 생기는 일회용 책략이 버려집니다.",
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
