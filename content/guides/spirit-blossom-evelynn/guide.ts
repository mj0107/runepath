import { zoePost, zoeSource } from "@/content/adventures/zoe-source";
import { edition } from "../edition";
import powerGlossary from "@/content/glossary/powers.generated.json";
import type { PowerPick } from "../types";
import { sources } from "@/content/sources";
import wiki from "@/content/sources/wiki/spirit-blossom-evelynn.json";
import relicGuide from "@/content/sources/runeterra-relics/spirit-blossom-evelynn.json";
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
      headline: "타격할 아군을 여러 명 준비하세요",
      intro:
        "아군 타격으로 손짓하는 시선을 생성하고 추가 타격으로 비용을 줄여 적 유닛을 빼앗으세요.",
      win: "빼앗은 아군들이 4번 이상 타격하면 비애를 먹는 자로 레벨 업합니다. 이후에는 빼앗은 아군 모두가 여파 4를 얻어 공격할 때마다 적 넥서스에 큰 피해를 줄 수 있습니다.",
    },
    tactics: [
      [
        "첫 손패",
        "그림자 사기꾼은 포착 불가로 안전하게 타격하면서 빼앗은 아군과 하루살이 아군까지 강화해 줍니다. 운명에 간청하는 자와 군도의 표식을 함께 잡으면 초반부터 적 추종자를 매혹해 교전 주도권을 가져올 수 있습니다.",
      ],
      [
        "모험 중 선택",
        "보상을 고를 때는 한 번에 큰 피해를 주는 유닛보다 여러 번 타격할 수 있는 유닛이 유리합니다.",
      ],
    ],
    growth: [
      [
        "2성 유혹",
        "시작 마나가 1 늘어나고 빼앗은 아군 모두가 +2|+0을 얻습니다. 초반에 뺏어 온 적 유닛도 공격력이 높아져 레벨 업 조건인 타격 4회를 채우기 쉬워집니다.",
      ],
      [
        "3성 내 거야! II",
        "아군 타격으로 생성되는 손짓하는 시선의 기본 비용이 6으로 낮아져 1성보다 훨씬 빨리 비용을 줄일 수 있습니다. 몇 번만 타격해도 적의 핵심 유닛을 손쉽게 빼앗을 수 있습니다.",
      ],
    ],
    builds: [
      {
        title: "흡수된 비애 / 바위의 위력",
        condition: "유물 슬롯 3개",
        priority: "general",
        slots: ["R0138", "R0091", "R0113"],
        rune: { id: "P0857" },
        tip: "바위의 위력으로 위엄과 체력을 보태고 흡수된 비애로 적 체력을 깎아 매혹하기 쉽게 만드세요. 이후 숨겨진 고서로 회복한 주문 마나를 써서 비용이 줄어든 손짓하는 시선을 바로 이어 쓰기 좋습니다.",
      },
      {
        title: "비밀 기술 / 메아리치는 영혼",
        condition: "유물 슬롯 3개",
        priority: "general",
        slots: ["R0085", "R0061", "R0080"],
        tip: "비밀 기술로 주문 강화량을 두 배로 키워 빼앗은 아군을 강하게 만드세요. 메아리치는 영혼으로 챔피언 주문을 자주 돌리고 내면의 야수의 압도로 넥서스를 뚫으면 다음 손짓하는 시선 비용도 함께 줄어듭니다.",
      },
      {
        title: "별에게 선택받은 자 / 그림자의 사도 / 럭스의 찬란히 빛나는 지휘봉",
        adventures: ["zoe"],
        zoeEvidence: "guideVideo",
        condition: "10성 조이 모험",
        priority: "adventure",
        slots: ["R0058", "R0060", "R0098"],
        rune: { id: "P0084", required: true },
        communitySources: [zoeSource(2, 4, 642), { title: "RuneterraRelics", url: "https://runeterrarelics.com/champions/spirit-blossom-evelynn/#build-infinite-loop" }, { title: "YouTube", url: "https://www.youtube.com/watch?v=TA6F7C6fKQM" }],
        tip: "사용하면 일회용 복사본을 만드는 비용 1 유닛을 찾으세요. 엉뚱한 영감으로 복사본을 무료로 내면서 이블린의 증강을 쌓고, 도전자를 쓰지 않고 압도로 공격하세요.",
      },
      {
        title: "바위의 위력 / 내면의 야수 / 흡수된 비애",
        adventures: ["zoe"],
        zoeEvidence: "guide",
        condition: "10성 조이 모험",
        priority: "adventure",
        slots: ["R0091", "R0080", "R0138"],
        rune: { id: "P0857" },
        communitySources: [zoePost(680516), zoePost(682887), zoeSource(1, 5, 645)],
        tip: "흡수된 비애로 체력이 낮아진 적을 손짓하는 시선으로 빼앗으세요. 체력이 높은 아군부터 공격에 보내 위엄과 압도로 포로 방어선을 뚫으세요.",
      },
    ],
    powers: [
      pickPower("P0075", "매 라운드 마나 보석이 늘어 핵심 유닛과 빼앗기 주문을 훨씬 빠르게 전개할 수 있습니다.", true),
      pickPower("P0112", "매 라운드 공격해 타격 횟수를 늘리면 손짓하는 시선 생성과 비용 감소, 레벨 업이 모두 빨라집니다.", true),
      pickPower("P0111", "매 라운드 주문 마나를 회복해 비용이 줄어든 손짓하는 시선과 매혹 주문을 바로 이어 쓰기 좋습니다.", true),
      pickPower("P0074", "첫 카드를 복사해 타격용 유닛이나 할인된 손짓하는 시선의 효율을 두 배로 끌어올립니다."),
      pickPower("P0084", "생성된 카드인 손짓하는 시선의 비용을 항상 1 줄여 초반부터 적 유닛을 빼앗기 쉬워집니다."),
      pickPower("P0113", "손짓하는 시선과 매혹 주문 전반의 비용을 낮춰 한 턴에 여러 장을 돌리기 좋습니다."),
      pickPower("P0071", "강화된 아군과 빼앗은 유닛이 방어벽을 뚫고 적 넥서스에 안정적으로 피해를 넣도록 돕습니다."),
      pickPower("P0083", "타격으로 적의 공격력을 낮춰 작은 아군도 살아남아 다시 타격할 기회를 만들기 좋습니다."),
    ],
    powersNote:
      "단순 능력치만 올리는 능력보다 타격 횟수를 늘리거나 손짓하는 시선 비용을 줄이는 능력을 우선하세요.",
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
