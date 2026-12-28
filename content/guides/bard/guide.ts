import { zoeSource } from "@/content/adventures/zoe-source";
import { edition } from "../edition";
import powerGlossary from "@/content/glossary/powers.generated.json";
import { sources } from "@/content/sources";
import type { PowerPick } from "../types";
import wiki from "@/content/sources/wiki/bard.json";
import relicGuide from "@/content/sources/runeterra-relics/bard.json";
import regional from "@/content/sources/dcinside/680514.json";

const glossary = powerGlossary as Record<
  string,
  { name: string; effect: string; rarity: string }
>;

const pickPower = (
  id: string,
  note: string,
  core = false,
): PowerPick => {
  const { name, effect, rarity } = glossary[id];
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
    revision: { version: "1.2.1", patch: "7.12", reviewedAt: "2026-12-27" },
    overview: {
      headline: "손에서 강화한 유닛을 내세요",
      intro:
        "덱에 고대의 종을 심고 뽑아 능력치가 오른 아군에게 추가 키워드를 붙여 전장을 키웁니다.",
      win: "전장이나 손에 든 아군의 능력치를 총 20 이상 올리면 바드가 레벨 업합니다. 레벨 업하면 공격 시 고대의 종을 여섯 개 심고 종이 터질 때마다 전장 아군에게도 +1|+1을 부여합니다.",
    },
    tactics: [
      [
        "첫 손패",
        "덱 맨 위에 곧바로 종을 심는 1비용 종을 울리는 자 버드와 포착 불가로 넥서스를 찌르며 굶주린 냥빼미를 벌어 주는 밴들 특공대원을 우선 남기세요. 우주의 결속은 5비용으로 무거우므로 초반에는 넘기는 편이 안전합니다.",
      ],
      [
        "운영 주의점",
        "고대의 종은 손에 든 유닛에 능력치를 부여하므로 손패에 유닛을 최소 한 장은 남겨 두세요. 유닛이 전부 전장에 나가 있으면 종이 터져도 강화할 대상이 사라집니다.",
      ],
    ],
    growth: [
      [
        "2성 우주의 존재",
        "시작 마나가 1 늘고 고대의 종이 붙은 카드를 뽑을 때마다 덱에 고대의 종 둘이 자동으로 다시 심깁니다. 초반부터 종이 마르지 않고 연쇄적으로 터져 바드의 레벨 업이 훨씬 빨라집니다.",
      ],
      [
        "3성 수호자의 축복 II",
        "능력치가 오른 아군을 소환할 때 받는 무작위 키워드가 하나에서 둘로 늘어납니다. 생명력 흡수나 포착 불가 같은 유용한 키워드가 붙을 확률이 높아져 중반 유지력이 크게 올라갑니다.",
      ],
    ],
    builds: [
      {
        adventures: ["zoe"],
        zoeTip: "빛나는 구의 날카로운 시야로 포착 불가 포로를 막아 내고, 메아리치는 영혼의 바드와 고대의 종으로 키운 아군으로 포로를 정리하세요.",
        title: "별벼림 건틀릿 / 빛나는 구 / 메아리치는 영혼",
        condition: "시작 마나 강화",
        priority: "consensus",
        slots: ["R0082", "R0026", "R0061"],
        communitySources: [
          zoeSource(1, 3, 128),
          regional,
          { title: relicGuide.title, url: relicGuide.url + "#build-titanic-tempo" },
        ],
        tip: "빛나는 구로 바드의 체력이 8이 되면 별벼림 건틀릿으로 시작 마나를 1 더 받습니다. 메아리치는 영혼이 덱에 바드 7장을 추가해 매 라운드 심는 고대의 종이 늘어납니다. 바드를 일찍 내고 공격해 종을 더 심으세요.",
      },
      {
        title: "메아리치는 영혼 / 숨겨진 고서",
        condition: "유물 슬롯 3개",
        priority: "general",
        slots: ["R0061", "R0113", "R0031"],
        tip: "메아리치는 영혼으로 덱에 바드 복사본을 늘리면 매 라운드 심기는 고대의 종 수가 크게 늘어납니다. 폭풍의 검으로 적 전체를 기절시킬 수 있도록 레벨 업 직전에 공격할 아군을 미리 깔아 두세요.",
      },
      {
        title: "대장군의 대책 / 대천사의 지팡이",
        condition: "유물 슬롯 3개",
        priority: "accessible",
        slots: ["R0020", "R0013", "R0028"],
        tip: "카멜레온의 목걸이로 덱에 바드를 늘려 매 라운드 심는 고대의 종을 보태세요. 대천사의 지팡이로 회복한 주문 마나로 대장군의 대책이 주는 챔피언 주문을 쓰면 종을 끊임없이 쌓을 수 있습니다.",
      },
    ],
    powers: [
      pickPower(
        "P0090",
        "별의 힘으로 무작위 키워드가 붙은 아군이 키워드 수만큼 추가 능력치를 얻어 전장이 빠르게 커집니다.",
        true,
      ),
      pickPower(
        "P0074",
        "매 라운드 처음 내는 유닛이나 주문이 한 번 더 발동해 강화된 아군과 고대의 종을 함께 늘리기 좋습니다.",
      ),
      pickPower(
        "P0069",
        "고대의 종으로 손에서 공격력을 쉽게 5 이상으로 키울 수 있어 아군을 낼 때마다 최약인 적을 바로 정리합니다.",
        true,
      ),
      pickPower(
        "P0105",
        "매 라운드 추가 드로우로 고대의 종을 더 자주 터뜨리고 바드 레벨 업 속도를 끌어올립니다.",
      ),
      pickPower(
        "P0097",
        "게임 시작 시 손패를 2장 더 받아 초반부터 고대의 종이 강화할 유닛을 안정적으로 확보할 수 있습니다.",
      ),
      pickPower(
        "P0117",
        "소환 직후 능력치가 올라 별의 힘의 무작위 키워드 조건을 바로 채울 수 있습니다.",
      ),
      pickPower(
        "P0682",
        "주문을 쓸 때마다 손에 든 아군을 강화해 고대의 종이 덜 터지는 라운드에도 레벨 업을 이어 갑니다.",
      ),
    ],
    powersNote:
      "손패를 비우는 버리기 위주 카드나 초반부터 유닛을 모두 전개해 손에 남길 유닛이 사라지는 구성은 피하세요. 고대의 종은 손에 든 아군이 있어야 제 역할을 합니다.",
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
