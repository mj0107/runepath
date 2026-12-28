import { zoePost, zoeSource } from "@/content/adventures/zoe-source";
import { edition } from "../edition";
import powerGlossary from "@/content/glossary/powers.generated.json";
import type { PowerPick } from "../types";
import { sources } from "@/content/sources";
import wiki from "@/content/sources/wiki/nautilus.json";
import relicGuide from "@/content/sources/runeterra-relics/nautilus.json";
import regional from "@/content/sources/dcinside/680511.json";

const glossary = powerGlossary as Record<string, { name: string; effect: string; rarity: string }>;
const pickPower = (id: string, note: string, core = false): PowerPick => {
  const entry = glossary[id];
  return { id, name: entry?.name ?? id, effect: entry?.effect ?? "", rarity: entry?.rarity as PowerPick["rarity"], note, ...(core ? { core: true } : {}) };
};

export default edition(
  {
    revision: { version: "1.1.5", patch: "7.12", reviewedAt: "2026-12-28" },
    overview: {
      headline: "폐기와 뽑기로 침몰을 앞당기세요",
      intro:
        "덱이 15장 이하로 줄어 침몰이 켜지면 바다괴물이 크게 강해집니다. 노틸러스가 레벨 업한 뒤 비용이 줄어든 바다괴물로 전장을 덮으세요.",
      win: "덱이 15장 이하가 되어 침몰 상태에 들어가면 노틸러스가 레벨 업하고 비용이 4 이상인 폐기된 아군 추종자들을 덱에 되돌려 넣습니다. 이후 아군 바다괴물의 비용이 4 줄어들어 대형 유닛을 쏟아낼 수 있습니다.",
    },
    tactics: [
      [
        "첫 손패",
        "소환 시 카드를 3장 폐기하는 1비용 쓰레기 수거꾼과 조율로 마나를 보태며 초반 수비를 맡을 2비용 툴툴민달팽이를 우선 남기세요. 2비용 집중 주문인 묵직한 금속은 초반 적 유닛을 정리하거나 장비를 부숴야 할 때 챙기면 좋습니다.",
      ],
      [
        "운영 주의점",
        "침몰이 켜지기 전까지는 비싼 바다괴물을 아끼기보다 첫 공격을 막아 줄 저비용 추종자를 먼저 세우세요. 노틸러스가 레벨 업하면 비용 4 이상인 폐기된 추종자는 다시 덱으로 돌아오니 초반 폐기를 아까워하지 않아도 됩니다.",
      ],
    ],
    growth: [
      [
        "2성 끝없는 전진",
        "시작 마나가 1 늘어 1라운드부터 툴툴민달팽이를 세우거나 쓰레기 수거꾼과 주문을 함께 쓸 수 있습니다. 게임 시작 시 40장 초과 카드를 털어 내고 침몰 전까지 카드를 뽑을 때마다 1장씩 추가로 폐기해 침몰 속도가 크게 빨라집니다.",
      ],
      [
        "3성 심해의 메아리 II",
        "침몰 시 추가로 얻는 +1|+1의 기준이 뽑거나 폐기한 카드 10장당에서 5장당으로 절반이나 줄어듭니다. 같은 시점에 침몰에 들어가도 바다괴물의 능력치가 두 배 가까이 더 붙어 교전에서 밀리지 않습니다.",
      ],
    ],
    builds: [
      {
        adventures: ["zoe"],
        zoeEvidence: "guideVideo",
        zoeTip: "시작 마나와 속임수 덱 체급으로 초반을 버티며 폐기로 침몰을 켠 뒤, 압도를 받은 대형 바다괴물로 포로와 챔피언을 정면 돌파하세요.",
        title: "속임수 덱 / 별벼림 건틀릿",
        condition: "유물 슬롯 3개",
        priority: "general",
        additionalSources: [zoeSource(4, 6, 507, 516), zoePost(677810), { title: "YouTube", url: "https://www.youtube.com/watch?v=1cmkmRWUhiY" }],
        slots: ["R0116", "R0082", "R0080"],
        tip: "별벼림 건틀릿의 시작 마나와 속임수 덱의 능력치 강화로 초반을 버티며 침몰 시점을 앞당기세요. 침몰 뒤에는 강해진 바다괴물에 내면의 야수의 압도와 종족 강화가 더해져 적 수비를 그대로 뚫고 마무리할 수 있습니다.",
      },
      {
        title: "별벼림 건틀릿 / 이글거리는 광휘",
        adventures: ["zoe"],
        zoeEvidence: "guides",
        condition: "10성 조이 모험",
        priority: "consensus",
        additionalSources: [zoeSource(2, 5, 506), zoePost(682887), regional],
        slots: ["R0082", "R0123", "R0080"],
        tip: "별벼림 건틀릿의 시작 마나로 전개를 앞당기고 이글거리는 광휘로 카드 뽑기가 붙은 저비용 주문을 돌려 침몰을 빠르게 켜세요. 내면의 야수의 압도와 종족 강화까지 겹치면 바다괴물 전체의 돌파력이 크게 올라갑니다.",
      },
    ],
    powers: [
      pickPower("P0075", "침몰 전 초반을 버티고 노틸러스와 고비용 바다괴물을 훨씬 빠르게 전개할 수 있습니다.", true),
      pickPower("P0074", "폐기·뽑기 주문을 한 번 더 복사해 침몰을 앞당기거나 침몰 뒤 바다괴물을 두 배로 깔 수 있습니다.", true),
      pickPower("P0067", "시작 마나를 늘려 첫 라운드부터 저비용 추종자와 폐기 주문을 함께 돌리기 좋아집니다.", true),
      pickPower("P0069", "침몰이 켜진 바다괴물은 대부분 공격력이 5 이상이라 소환할 때마다 적을 정리해 전장을 장악하기 쉽습니다.", true),
      pickPower("P0078", "매 라운드 모든 아군에게 +1|+1을 누적해 초반 저비용 수비 유닛과 바다괴물이 모두 강해집니다."),
      pickPower("P0107", "침몰이 켜지기 전까지 최강 적의 공격을 매 라운드 묶어 덱이 줄어드는 시간을 벌기 좋습니다."),
      pickPower("P0056", "뽑은 카드의 비용이 줄어 폐기·뽑기 주문을 이어 쓰고 침몰 뒤 바다괴물을 쏟아내기 수월합니다."),
      pickPower("P0113", "폐기·뽑기 주문의 비용을 줄여 한 라운드에 더 많은 카드를 털어 내 침몰을 앞당깁니다."),
    ],
    powersNote: "덱 장수를 늘리거나 카드를 덱에 계속 섞어 넣는 능력(복사본 생성 등)은 침몰 시점을 늦추므로 피하세요.",
    powerRefs: [sources.riotPowers],
  },
  {
    wiki,
    relicGuide,
    regional,
    cardSet: {
      title: "Data Dragon 카드",
      url: "https://dd.b.pvp.net/7_12_0/set2/ko_kr/data/set2-ko_kr.json",
    },
  },
);
