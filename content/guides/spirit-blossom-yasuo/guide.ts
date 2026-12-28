import { zoePost, zoeSource } from "@/content/adventures/zoe-source";
import { edition } from "../edition";
import powerGlossary from "@/content/glossary/powers.generated.json";
import type { PowerPick } from "../types";
import { sources } from "@/content/sources";
import wiki from "@/content/sources/wiki/spirit-blossom-yasuo.json";
import relicGuide from "@/content/sources/runeterra-relics/spirit-blossom-yasuo.json";
import regional from "@/content/sources/dcinside/680516.json";

const glossary = powerGlossary as Record<string, { name: string; effect: string; rarity: string }>;
const pickPower = (id: string, note: string, core = false): PowerPick => {
  const entry = glossary[id];
  return { id, name: entry?.name ?? id, effect: entry?.effect ?? "", rarity: entry?.rarity as PowerPick["rarity"], note, ...(core ? { core: true } : {}) };
};

export default edition(
  {
    revision: { version: "1.1.6", patch: "7.12", reviewedAt: "2026-12-28" },
    overview: {
      headline: "폭풍 전달자가 된 카드를 확인하세요",
      intro:
        "손패의 폭풍 전달자를 먼저 사용하고 다음 전달자를 이어 쓸 마나를 남겨 두세요.",
      win: "폭풍 결집을 15회 이상 시전하면 동생으로 레벨 업합니다. 시전 횟수만큼 영혼의 꽃 야스오의 비용도 함께 줄어들며 레벨 업 뒤에는 공격할 때마다 최강인 적을 소멸시켜 전장을 장악합니다.",
    },
    tactics: [
      [
        "첫 손패",
        "영감을 주는 스승과 깨어난 영혼을 우선 남겨 초반 수비와 성장을 챙기세요. 영혼과의 교감은 마나가 모인 뒤 폭풍 전달자를 확보하는 카드이므로 초반에는 저비용 유닛을 먼저 잡는 편이 안정적입니다.",
      ],
      [
        "운영 주의점",
        "손패에 고비용 카드만 남아 있으면 폭풍 전달자가 지정되어도 바로 쓰기 어렵습니다. 저비용 카드를 적절히 남겨 폭풍 결집 연계가 끊기지 않게 관리하세요.",
      ],
    ],
    growth: [
      [
        "2성 성찰의 바람",
        "시작 마나가 1 늘어나고 챔피언을 사용할 때마다 카드 1장을 뽑아 폭풍 전달자로 만듭니다. 손패가 마르지 않으면서 폭풍 결집 횟수도 더 안정적으로 쌓을 수 있습니다.",
      ],
      [
        "3성 폭풍전야 II",
        "1성에서는 라운드 시작에만 폭풍 전달자가 지정되지만 3성에서는 폭풍 전달자를 사용한 직후에도 손패에 새 전달자가 생깁니다. 마나가 허락하는 한 한 라운드에 폭풍 결집을 연달아 시전해 영혼의 꽃 야스오 소환과 레벨 업을 크게 앞당길 수 있습니다.",
      ],
    ],
    builds: [
      {
        title: "야스오의 바람검 / 완성형 마공학 핵",
        condition: "유물 슬롯 3개",
        priority: "consensus",
        additionalSources: [regional],
        slots: ["R0103", "R0125", "R0020"],
        rune: { id: "P0084" },
        tip: "완성형 마공학 핵의 업그레이드와 대장군의 대책이 주는 챔피언 주문으로 매 라운드 폭풍 결집 횟수를 꾸준히 쌓으세요. 야스오의 바람검으로 귀환시킨 적의 비용까지 늘려 두면 상대의 재전개를 늦추기 좋습니다.",
      },
      {
        title: "완성형 마공학 핵 / 주문술사의 교향곡",
        adventures: ["zoe"],
        zoeEvidence: "guide",
        condition: "10성 조이 모험",
        priority: "adventure",
        rune: { id: "P0224" },
        additionalSources: [zoeSource(2, 4, 706)],
        slots: ["R0125", "R0086", "R0066"],
        tip: "완성형 마공학 핵과 주문술사의 교향곡이 만들어 주는 0비용 주문으로 폭풍 결집을 연달아 발동하세요. 영혼의 꽃 야스오를 일찍 낸 뒤에는 차원문 친구들이 생성한 고비용 유닛 둘을 앞세워 전장을 굳힐 수 있습니다.",
      },
      {
        title: "완성형 마공학 핵 / 야스오의 바람검 / 운명의 덱",
        adventures: ["zoe"],
        condition: "10성 조이 모험",
        priority: "adventure",
        rune: { id: "P0803" },
        slots: ["R0125", "R0103", "R0134"],
        communitySources: [zoeSource(3, 5, 699)],
        tip: "폭풍 결집으로 비용을 줄인 야스오를 내면 바람에 실린 유적으로 +3|+3을 얻습니다. 만능 카드로 레드 카드를 골라 포로를 정리하세요. 레벨 업한 야스오는 공격할 때 최강인 적을 소멸시킵니다.",
      },
      {
        title: "완성형 마공학 핵 / 야스오의 바람검 / 별벼림 건틀릿",
        adventures: ["zoe"],
        zoeEvidence: "guide",
        condition: "7성 영혼의 꽃 야스오 / 10성 조이 모험",
        priority: "consensus",
        rune: { id: "P0803" },
        slots: ["R0125", "R0103", "R0082"],
        communitySources: [zoePost(680516), zoePost(682887), zoePost(681146)],
        tip: "게임 시작 전에 야스오를 거대로 만들어 별벼림 건틀릿의 추가 마나를 받으세요. 폭풍 전달자가 된 마공학 핵 업그레이드를 쓰고 비용이 줄어든 야스오를 내면 바람에 실린 유적으로 +3|+3을 얻습니다.",
      },
    ],
    powers: [
      pickPower(
        "P0075",
        "매 라운드 마나 보석을 늘려 폭풍 전달자를 한 턴에 여러 번 이어 쓸 수 있습니다.",
        true,
      ),
      pickPower(
        "P0074",
        "매 턴 첫 카드를 복사해 폭풍 결집 시전 횟수와 필드 전개를 동시에 앞당깁니다.",
        true,
      ),
      pickPower(
        "P0067",
        "초반부터 마나 여유가 생겨 손패의 폭풍 전달자가 막히지 않습니다.",
      ),
      pickPower(
        "P0084",
        "유물이나 능력으로 생성된 카드의 비용을 줄여 폭풍 결집 연계를 수월하게 이어 갑니다.",
        true,
      ),
      pickPower(
        "P0111",
        "매 라운드 주문 마나를 회복해 저비용 주문과 폭풍 전달자 연계를 이어 가기 좋습니다.",
      ),
      pickPower(
        "P0113",
        "주문 비용을 낮춰 한 라운드에 여러 번 폭풍 결집을 쌓을 수 있습니다.",
      ),
      pickPower(
        "P0104",
        "매 라운드 손에 0~1비용 생성 카드를 보충해 폭풍 전달자 연계가 끊기지 않게 돕습니다.",
      ),
    ],
    powersNote:
      "손패가 무거운 카드 위주로 구성되면 폭풍 전달자가 지정되어도 바로 쓰기 어렵습니다. 카드 비용을 높이거나 손패를 불필요하게 늘리는 능력은 피하세요.",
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
