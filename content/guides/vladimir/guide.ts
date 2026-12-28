import { zoePost, zoeSource } from "@/content/adventures/zoe-source";
import { edition } from "../edition";
import powerGlossary from "@/content/glossary/powers.generated.json";
import type { PowerPick } from "../types";
import { sources } from "@/content/sources";
import regional from "@/content/sources/dcinside/680508.json";
import wiki from "@/content/sources/wiki/vladimir.json";
import relicGuide from "@/content/sources/runeterra-relics/vladimir.json";

const glossary = powerGlossary as Record<string, { name: string; effect: string; rarity: string }>;
const pickPower = (id: string, note: string, core = false): PowerPick => {
  const entry = glossary[id];
  return { id, name: entry?.name ?? id, effect: entry?.effect ?? "", rarity: entry?.rarity as PowerPick["rarity"], note, ...(core ? { core: true } : {}) };
};

export default edition(
  {
    revision: { version: "1.1.6", patch: "7.12", reviewedAt: "2026-12-28" },
    overview: {
      headline: "피해를 견딜 아군을 남기세요",
      intro:
        "피해를 받고도 살아남는 아군을 늘리고 블라디미르 오른쪽에 배치해 적 넥서스를 압박하세요.",
      win: "아군 유닛 다섯 이상이 피해를 버티고 생존하면 블라디미르가 레벨 업합니다. 레벨 업하면 재생을 얻고 공격 시 오른쪽 아군 수만큼 적 넥서스의 체력을 흡수합니다.",
    },
    tactics: [
      [
        "첫 손패",
        "진홍회 귀족을 남겨 아군에게 피해를 주면서 압도와 공격력을 챙기고 피에는 피로 생존한 추종자를 복사해 두세요. 소중한 새끼거미는 1비용 공포 유닛으로 초반 압박에 좋지만 체력이 1이라 자해 피해에 바로 쓰러지지 않도록 주의해야 합니다.",
      ],
      [
        "모험 중 선택",
        "체력이 1인 유닛은 3성의 사용 시 체력 흡수 효과에 바로 쓰러집니다. 모험 중 새 유닛을 고를 때는 체력이 2 이상인 카드를 우선하세요.",
      ],
    ],
    growth: [
      [
        "2성 혈마법",
        "시작 마나가 1 늘어나고 라운드 시작마다 손에 혈마법이 없으면 1장을 생성합니다. 매 라운드 아군에게 피해를 주고 효과를 발동할 수단이 끊기지 않아 블라디미르 레벨 업이 수월해집니다.",
      ],
      [
        "3성 핏빛 격노 II",
        "1성의 자해 생존 시 +2|+0 효과에 더해 아군을 사용할 때마다 그 아군의 체력을 1 흡수합니다. 체력이 2 이상인 아군은 소환하자마자 피해를 버티고 생존해 강화와 레벨 업 조건을 동시에 채워 줍니다.",
      ],
    ],
    builds: [
      {
        adventures: ["zoe"],
        zoeEvidence: "guideVideo",
        zoeTip: "얼음 무덤에서 블라디미르가 나오면 포로의 공격을 견딜 아군으로 막으세요. 피해를 받고 살아남은 아군은 주시자의 우상으로 강인함을 얻습니다. 이미 강인함이 있다면 대신 +1|+1을 얻고 아군 명소가 1라운드 진행됩니다. 블라디미르는 피해를 버틸 때마다 감시자의 판금으로 +3|+3을 얻습니다.",
        title: "감시자의 판금 / 주시자의 우상",
        condition: "유물 슬롯 3개",
        priority: "consensus",
        additionalSources: [zoeSource(4, 6, 880), zoePost(682887), zoePost(684320), { title: "YouTube", url: "https://www.youtube.com/watch?v=gAgMkH3Xb9Y" }],
        slots: ["R0159", "R0190", "R0109"],
        tip: "얼음 무덤으로 블라디미르가 안전하게 합류할 시간을 벌어 두세요. 주시자의 우상으로 아군에게 강인함을 붙이고 감시자의 판금으로 피해를 버티며 여러 아군을 함께 키울 수 있습니다.",
      },
      {
        title: "감시자의 판금 (선택형)",
        condition: "유물 슬롯 3개",
        priority: "consensus",
        additionalSources: [regional],
        slots: ["R0159"],
        choices: [
          {
            pick: 2,
            options: ["R0048", "R0058", "R0122", "R0060"],
            note: "화학공학 복제기와 별에게 선택받은 자 연계 추천",
          },
        ],
        tip: "블라디미르에게 피해를 자주 입혀 감시자의 판금의 +3|+3 강화와 무작위 키워드를 빠르게 쌓으세요. 남은 두 슬롯에는 화학공학 복제기나 별에게 선택받은 자를 조합하면 성장 속도가 더 빨라집니다.",
      },
      {
        title: "광전사의 죔쇠 / 타락한 별 조각",
        condition: "3성 추천 / 유물 슬롯 3개",
        stage: { star: 3, reason: "라운드가 끝나면 사라지는 아군의 강화 효과를 타락한 별 조각으로 흡수하면 블라디미르에게 남길 수 있습니다." },
        priority: "accessible",
        slots: ["R0019", "R0045", "R0025"],
        tip: "광전사의 죔쇠로 피해를 버티며 강해진 아군을 블라디미르 오른쪽에 두고 공격해 타락한 별 조각으로 능력치를 흡수하세요. 트롤 왕의 왕관의 압도가 더해지면 적 넥서스까지 한 번에 뚫을 수 있습니다.",
      },
    ],
    powers: [
      pickPower("P0089", "자해 피해를 버틴 아군에게 매번 +1|+1이 쌓여 블라디미르 레벨 업과 전투력 강화가 동시에 이루어집니다.", true),
      pickPower("P0074", "매 턴 처음 사용하는 유닛이나 혈마법 카드를 복사해 전장 전개와 자해 생존 스택을 빠르게 늘립니다.", true),
      pickPower("P0075", "매 라운드 마나 보석을 늘려 블라디미르와 핵심 추종자를 앞당겨 전개할 수 있습니다."),
      pickPower("P0067", "게임 시작 시 마나 보석을 하나 더 얻어 초반부터 체력이 높은 아군을 안정적으로 소환합니다."),
      pickPower("P0111", "매 라운드 주문 마나를 채워 혈마법과 피에는 피를 부담 없이 사용하도록 돕습니다."),
      pickPower("P0935", "체력 1로 자해 피해를 버틴 아군을 완전히 회복시켜 다음 라운드에도 생존 효과를 다시 발동할 수 있습니다."),
    ],
    powersNote: "아군에게 추가 피해를 주는 효과는 체력이 낮은 유닛을 3성 핏빛 격노 II 효과나 자해 피해로 바로 쓰러뜨릴 수 있으니 주의하세요.",
    powerRefs: [sources.riotPowers],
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
