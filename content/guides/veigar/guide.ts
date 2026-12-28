import { zoePost, zoeSource } from "@/content/adventures/zoe-source";
import { edition } from "../edition";
import powerGlossary from "@/content/glossary/powers.generated.json";
import type { PowerPick } from "../types";
import { sources } from "@/content/sources";
import wiki from "@/content/sources/wiki/veigar.json";
import relicGuide from "@/content/sources/runeterra-relics/veigar.json";
import regional from "@/content/sources/dcinside/652163.json";

const glossary = powerGlossary as Record<string, { name: string; effect: string; rarity: string }>;
const pickPower = (id: string, note: string, core = false): PowerPick => {
  const entry = glossary[id];
  return {
    id,
    name: entry?.name ?? id,
    effect: entry?.effect ?? "",
    rarity: entry?.rarity as PowerPick["rarity"],
    note,
    ...(core ? { core: true } : {}),
  };
};

export default edition(
  {
    revision: { version: "1.1.4", patch: "7.12", reviewedAt: "2026-12-28" },
    overview: {
      headline: "어둠을 키워 넥서스를 노리세요",
      intro:
        "초반에는 어둠으로 공격력이 높은 적 유닛을 처치하고 베이가가 레벨 업하면 남은 피해를 적 넥서스에 집중하세요.",
      win: "어둠으로 피해를 12 이상 입히면 베이가가 레벨 업합니다. 레벨 업하면 어둠으로 적 넥서스까지 직접 노릴 수 있어 마무리 속도가 빨라집니다.",
    },
    tactics: [
      [
        "첫 손패",
        "문어수달로 조율 마나를 챙기며 초반 공격을 막고 어둠전구 시종을 남겨 어둠을 빠르게 확보하세요. 탐침용 막대기는 2비용 신속 주문이라 체력 1인 적을 자르면서 손패를 순환하기 좋습니다.",
      ],
      [
        "운영 주의점",
        "매 라운드 어둠이 손에 생성되므로 손패 공간을 최소 한 칸은 비워 두세요.",
      ],
    ],
    growth: [
      [
        "2성 전지전능!",
        "시작 마나가 1 늘어나 베이가를 한 라운드 일찍 낼 수 있습니다. 무엇보다 어둠이 즉발 주문으로 빨라져 상대가 방어 수단을 쓰기 전에 즉시 적 유닛을 정리할 수 있습니다.",
      ],
      [
        "3성 나는 악이다! II",
        "1성에서는 손에 어둠이 있으면 비용만 1 줄어들지만 3성에서는 매 라운드 시작마다 비용이 0인 어둠을 바로 얻습니다. 마나를 아끼면서 매 라운드 어둠 피해를 쌓아 레벨 업 시점을 앞당기기 좋습니다.",
      ],
    ],
    builds: [
      {
        adventures: ["zoe"],
        zoeEvidence: "video",
        zoeTip: "얼음 무덤과 수호 천사로 베이가를 유지해 어둠 피해를 키운 뒤 마나 보석 여섯부터 어둠을 복제하세요. 즉발 어둠으로 포로와 적 챔피언부터 끊어야 남은 피해가 넥서스에 들어갑니다.",
        title: "얼음 무덤 / 화학공학 복제기",
        condition: "유물 슬롯 3개",
        priority: "general",
        additionalSources: [zoeSource(6, 6, 814), { title: "YouTube", url: "https://www.youtube.com/watch?v=wmGSJGc8g7I" }],
        slots: ["R0109", "R0048", "R0007"],
        tip: "얼음 무덤과 수호 천사로 베이가가 전장에 머무는 시간을 늘려 어둠 피해를 꾸준히 키우세요. 마나 보석이 6개 이상 모이면 화학공학 복제기로 어둠을 두 번씩 쏘아 적 넥서스를 빠르게 마무리할 수 있습니다.",
      },
      {
        title: "얼음 무덤 / 화학공학 복제기 / 킨드레드의 표식",
        adventures: ["zoe"],
        zoeEvidence: "guide",
        condition: "10성 조이 모험",
        priority: "adventure",
        slots: ["R0109", "R0048", "R0185"],
        communitySources: [zoePost(682887), zoeSource(2, 6, 815)],
        tip: "얼음 무덤에서 베이가가 나올 자리를 비워 두세요. 킨드레드의 표식으로 체력이 1이 된 적은 아군에게 맡기고 어둠으로 더 튼튼한 포로를 처치하세요.",
      },
    ],
    powers: [
      pickPower("P0444", "어둠 한 장으로 더 큰 피해를 줘 베이가가 빨리 레벨 업합니다. 그 뒤엔 어둠으로 적 넥서스를 직접 노리세요."),
      pickPower(
        "P0074",
        "매 턴 처음으로 사용하는 어둠이나 베이가를 복사해 피해 누적 속도를 두 배로 끌어올립니다.",
        true,
      ),
      pickPower(
        "P0599",
        "어둠을 쓸 때마다 손에 일회용 복사본이 생겨 한 라운드에 여러 번 어둠 피해를 쌓을 수 있습니다.",
        true,
      ),
      pickPower(
        "P0113",
        "어둠을 비롯한 모든 주문 비용을 1 줄여 초반부터 마나 부담 없이 어둠을 순환시킵니다.",
        true,
      ),
      pickPower(
        "P0111",
        "매 라운드 주문 마나를 회복해 3성 전에도 어둠과 보조 주문을 끊기지 않게 사용할 수 있습니다.",
      ),
      pickPower(
        "P0062",
        "베이가를 낼 때 하루살이 복사본이 함께 소환되어 어둠 피해가 더 빠르게 늘어납니다.",
      ),
      pickPower(
        "P0083",
        "어둠으로 큰 피해를 주면서 생존한 적의 공격력도 함께 깎아 초반 방어가 안정됩니다.",
      ),
    ],
    powersNote:
      "매 라운드 손에 어둠이 생성되므로 손패를 채우는 능력을 여러 개 겹치면 손패 공간이 막혀 어둠이 타 버릴 수 있습니다. 어둠 사용 시점을 늦추거나 주문 비용을 올리는 변수는 피하세요.",
    powerRefs: [sources.riotPowers],
  },
  {
    wiki,
    relicGuide,
    regional,
    cardSet: {
      title: "Data Dragon 카드",
      url: "https://dd.b.pvp.net/7_12_0/set5/ko_kr/data/set5-ko_kr.json",
    },
  },
);
