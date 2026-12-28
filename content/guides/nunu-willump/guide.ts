import { zoePost, zoeSource } from "@/content/adventures/zoe-source";
import { edition } from "../edition";
import powerGlossary from "@/content/glossary/powers.generated.json";
import type { PowerPick } from "../types";
import { sources } from "@/content/sources";
import wiki from "@/content/sources/wiki/nunu-willump.json";
import relicGuide from "@/content/sources/runeterra-relics/nunu-willump.json";
import regional from "@/content/sources/dcinside/652161.json";

const glossary = powerGlossary as Record<string, { name: string; effect: string; rarity: string }>;
const pickPower = (id: string, note: string, core = false): PowerPick => {
  const entry = glossary[id];
  return { id, name: entry?.name ?? id, effect: entry?.effect ?? "", rarity: entry?.rarity as PowerPick["rarity"], note, ...(core ? { core: true } : {}) };
};

export default edition(
  {
    revision: { version: "1.1.6", patch: "7.12", reviewedAt: "2026-12-28" },
    overview: {
      headline: "덱을 키운 다음 설인을 뽑으세요",
      intro:
        "저비용 유닛부터 차례로 내서 덱의 아군을 키운 뒤 강해진 눈덩이와 설인으로 전장을 밀어붙이는 챔피언입니다.",
      win: "눈덩이를 넷 이상 소환하면 누누와 윌럼프가 레벨 업하고 덱에서 가장 강한 눈덩이 하나를 뽑습니다. 이후 누누와 윌럼프와 모든 눈덩이 카드가 압도를 얻어 적 방어선을 그대로 뚫기 쉬워집니다.",
    },
    tactics: [
      [
        "첫 손패",
        "최후의 숨결로 눈덩이화를 여는 눈사람 누누와 눈덩이 윌럼프, 필요한 카드를 골라 뽑아 주는 프렐요드의 설화 지킴이를 우선 남기세요. 1비용 즉발 주문인 눈덩이 팡팡팡은 전장에 설인이 늘어난 뒤 적 유닛을 끊을 때 유용합니다.",
      ],
      [
        "운영 주의점",
        "강화된 설인이나 눈덩이만 기다리다 초반 넥서스 체력을 크게 잃지 않도록 주의하세요. 1비용과 2비용 유닛부터 전개해 방어를 챙기면서 덱 전체 능력치를 쌓아 올리는 편이 안정적입니다.",
      ],
    ],
    growth: [
      [
        "2성 설인 마법",
        "시작 마나가 1 늘어 1라운드부터 2비용 누누와 윌럼프나 프렐요드의 설화 지킴이를 바로 낼 수 있습니다. 게임 시작 시 덱에 눈덩이 다섯이 섞여 들어가므로 레벨 업 조건과 강화된 눈덩이 뽑기를 초반부터 굴리기 쉬워집니다.",
      ],
      [
        "3성 프렐요드의 부름 II",
        "유닛을 낼 때 덱 전체에 붙는 강화가 일반 유닛은 +1|+0에서 +1|+1로, 설인이나 5비용 이상은 +1|+1에서 +2|+2로 오릅니다. 두 조건을 모두 채우면 +3|+3씩 올라 몇 라운드만 지나도 뽑는 유닛마다 훨씬 큰 체급을 갖추게 됩니다.",
      ],
    ],
    builds: [
      {
        title: "죽음의 항거 / 유령 가위",
        condition: "유물 슬롯 3개",
        priority: "general",
        slots: ["R0059", "R0092", "R0045"],
        tip: "죽음의 항거를 낀 누누와 윌럼프는 공격 중 죽지 않으므로 마음 놓고 공격을 선언하세요. 오른쪽에 크게 자란 설인이나 눈덩이를 두면 유령 가위의 복사본 소환과 타락한 별 조각의 능력치 흡수가 함께 터져 단숨에 큰 피해를 줄 수 있습니다.",
      },
      {
        title: "타락한 별 조각 / 수호자의 보주",
        condition: "유물 슬롯 3개",
        priority: "accessible",
        slots: ["R0045", "R0052", "R0013"],
        tip: "수호자의 보주로 덱에 서사급 아이템을 보태고 타락한 별 조각으로 강화된 추종자의 능력치와 키워드를 흡수하세요. 대천사의 지팡이로 매 라운드 채워지는 주문 마나는 눈덩이 팡팡팡 같은 주문에 아낌없이 쓰면 됩니다.",
      },
      {
        title: "찾아낸 행운 / 유령 가위 / 타락한 별 조각",
        adventures: ["zoe"],
        condition: "10성 조이 모험",
        priority: "adventure",
        slots: ["R0062", "R0092", "R0045"],
        communitySources: [zoeSource(3, 6, 550)],
        tip: "유령 가위를 타락한 별 조각보다 먼저 장착하세요. 누누와 윌럼프 오른쪽에 강화한 설인 추종자를 놓으면 공격할 때 하루살이 복사본을 먼저 만들고 원본의 능력치와 키워드를 흡수합니다.",
      },
      {
        title: "메아리치는 영혼 / 공허 태생 껍질 / 이글거리는 광휘",
        adventures: ["zoe"],
        zoeEvidence: "guides",
        condition: "10성 조이 모험",
        priority: "adventure",
        slots: ["R0061", "R0049", "R0123"],
        communitySources: [zoePost(652161), zoePost(682887), zoePost(681174)],
        tip: "누누와 윌럼프를 먼저 내고 포로가 챔피언으로 변하기 전에 처치해 키워드를 얻으세요. 설인을 낼 때마다 덱이 강화되니 카드 뽑기가 붙은 주문은 그 뒤에 쓰세요.",
      },
    ],
    powers: [
      pickPower("P0074", "매 턴 처음 쓰는 유닛이나 눈덩이를 두 번씩 전개해 덱 강화와 레벨 업을 한꺼번에 앞당깁니다.", true),
      pickPower("P0069", "덱 강화가 누적된 뒤 소환하는 설인과 눈덩이가 소환 즉시 적 유닛을 타격해 전장을 정리합니다.", true),
      pickPower("P0062", "누누와 윌럼프의 하루살이 복사본을 함께 소환해 덱 강화와 눈덩이 전개를 빠르게 굴립니다."),
      pickPower("P0056", "강화된 눈덩이나 설인을 뽑은 라운드에 바로 가볍게 내려 전개 속도를 끌어올립니다."),
      pickPower("P0111", "매 라운드 주문 마나를 회복해 눈덩이 팡팡팡 같은 저비용 주문을 부담 없이 사용할 수 있습니다."),
    ],
    tooltipPowers: [
      { id: "P0048", ...powerGlossary.P0048 },
    ],
    powersNote: "유닛을 내며 덱을 키워야 하므로, 유닛 비용이 늘어나는 진보의 대가는 피하는 편이 좋습니다.",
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
