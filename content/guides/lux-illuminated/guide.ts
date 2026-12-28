import { zoePost, zoeSource } from "@/content/adventures/zoe-source";
import { edition } from "../edition";
import powerGlossary from "@/content/glossary/powers.generated.json";
import type { PowerPick } from "../types";
import { sources } from "@/content/sources";
import wiki from "@/content/sources/wiki/lux-illuminated.json";
import relicGuide from "@/content/sources/runeterra-relics/lux-illuminated.json";
import regional from "@/content/sources/dcinside/652160.json";

const glossary = powerGlossary as Record<string, { name: string; effect: string; rarity: string }>;
const pickPower = (id: string, note: string, core = false): PowerPick => {
  const entry = glossary[id];
  return { id, name: entry?.name ?? id, effect: entry?.effect ?? "", rarity: entry?.rarity as PowerPick["rarity"], note, ...(core ? { core: true } : {}) };
};

export default edition(
  {
    revision: { version: "1.1.5", patch: "7.12", reviewedAt: "2026-12-28" },
    overview: {
      headline: "지원받을 아군을 오른쪽에 놓으세요",
      intro:
        "지원 순서를 맞추고 강화 주문으로 같은 아군을 다시 지정하면 영혼이 빠르게 쌓입니다.",
      win: "공격한 아군의 이로운 키워드와 공격 중 얻은 이로운 키워드 총합이 20 이상이 되면 레벨 업합니다. 이후 아군이 영혼 효과를 얻을 때마다 한 번 더 얻어 성장 속도가 배로 빨라집니다.",
    },
    tactics: [
      [
        "첫 손패",
        "1비용 자로 라이트페더로 손의 아군에게 영혼을 미리 붙이고 2비용 광명 요정으로 지원 연계를 준비하세요. 진형을 갖춰라!는 즉발 주문이라 교전 중 아군을 살리면서 대상 지정 효과까지 함께 챙기기 좋습니다.",
      ],
      [
        "운영 주의점",
        "지원해 주는 유닛이나 지원받는 유닛이 먼저 끊기면 영혼과 여파 누적이 멈춥니다. 첫 공격에 들어가기 전까지는 두 유닛을 안전하게 살려 두세요.",
      ],
    ],
    growth: [
      [
        "2성 영감을 주는 존재",
        "시작 마나가 1 늘어 1라운드부터 광명 요정이나 자로 라이트페더를 안정적으로 꺼낼 수 있습니다. 매 라운드 손에 프리즘 보호막이 생기거나 비용이 줄어 아군을 보호하면서 대상 지정 효과도 꾸준히 발동합니다.",
      ],
      [
        "3성 빛이 우리를 인도해요 II",
        "1성에서는 대상 지정이나 지원 시 영혼만 붙지만 3성에서는 여파 효과까지 함께 부여합니다. 공격할 때마다 이로운 키워드 총합과 직접 피해가 같이 쌓여 레벨 업과 넥서스 압박이 모두 빨라집니다.",
      ],
    ],
    builds: [
      {
        adventures: ["zoe"],
        zoeTip: "지휘봉 추종자와 찾아낸 행운의 0비용 카드로 전장을 빨리 채운 뒤, 지원 순서를 맞춰 공격해 가속 강화로 포로부터 돌파하세요.",
        title: "럭스의 찬란히 빛나는 지휘봉 / 공포분쇄 도끼",
        condition: "유물 슬롯 3개",
        priority: "general",
        additionalSources: [zoeSource(3, 5, 435)],
        slots: ["R0098", "R0097", "R0062"],
        tip: "공격 전에 영혼과 여파를 여러 아군에게 미리 붙여 두세요. 공격 시 공포분쇄 도끼의 가속 효과가 발동해 전장의 아군 전체가 한꺼번에 강해집니다.",
      },
      {
        title: "공포분쇄 도끼 / 킨코우 전통",
        condition: "2성 이상",
        priority: "alternative",
        slots: ["R0098", "R0097", "R0186"],
        communitySources: [
          { title: "Reddit", url: "https://www.reddit.com/r/LegendsOfRuneterra/comments/1ypya1n/comment/19uiw8l87sl8g/" },
        ],
        tip: "공격 전에 광명 요정에게 프리즘 보호막을 쓰고 요정 바로 오른쪽에 럭스를 놓으세요. 공격할 때 요정이 럭스를 지원하면 이번 라운드에 럭스도 요정의 보호막과 다른 이로운 키워드를 얻습니다. 두 유닛이 각각 보호막을 얻으면 마나를 총 2 회복합니다.",
      },
      {
        title: "럭스의 찬란히 빛나는 지휘봉 / 찾아낸 행운 / 크라운가드 유산",
        adventures: ["zoe"],
        zoeEvidence: "guide",
        condition: "10성 조이 모험",
        priority: "adventure",
        slots: ["R0098", "R0062", "R0001"],
        communitySources: [zoePost(652160), zoePost(682887), zoeSource(2, 6, 433)],
        tip: "럭스를 내고 찾아낸 행운으로 뽑은 카드를 비용 없이 쓰세요. 지원받을 아군을 오른쪽에 놓고 공격해 럭스가 레벨 업하면 결집으로 한 번 더 공격하세요.",
      },
    ],
    powers: [
      pickPower(
        "P0090",
        "영혼·여파와 지원으로 이로운 키워드가 빠르게 늘어나 아군 전체의 능력치가 크게 상승합니다.",
        true,
      ),
      pickPower(
        "P0112",
        "매 라운드 결집해 지원과 대상 지정 효과를 반복 발동하면 레벨 업과 넥서스 압박이 빨라집니다.",
        true,
      ),
      pickPower(
        "P0386",
        "프리즘 보호막이나 강화 주문으로 아군을 지정할 때마다 보호막이 붙어 전열이 안정적으로 유지됩니다.",
      ),
      pickPower(
        "P0116",
        "소환할 때부터 키워드가 추가되어 럭스 레벨 업 조건인 이로운 키워드 총합을 쉽게 채웁니다.",
      ),
      pickPower(
        "P0093",
        "일시 버프 주문의 능력치를 영구히 남겨 지원 연계로 키운 아군을 오래 유지할 수 있습니다.",
      ),
    ],
    powersNote:
      "유닛이 먼저 끊기면 지원과 영혼 누적이 멈추므로 하루살이 복사나 자해 계열 능력보다는 키워드·보호막·결집 능력을 우선 챙기는 편이 안정적입니다.",
    powerRefs: [sources.riotPowers],
  },
  {
    wiki,
    relicGuide,
    regional,
    cardSet: {
      title: "Data Dragon 카드",
      url: "https://dd.b.pvp.net/7_12_0/set9/ko_kr/data/set9-ko_kr.json",
    },
  },
);
