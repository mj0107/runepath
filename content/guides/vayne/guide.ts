import { zoePost, zoeSource } from "@/content/adventures/zoe-source";
import { edition } from "../edition";
import powerGlossary from "@/content/glossary/powers.generated.json";
import type { PowerPick } from "../types";
import { sources } from "@/content/sources";
import wiki from "@/content/sources/wiki/vayne.json";
import relicGuide from "@/content/sources/runeterra-relics/vayne.json";
import regional from "@/content/sources/dcinside/652160.json";

const glossary = powerGlossary as Record<string, { name: string; effect: string; rarity: string }>;
const pickPower = (id: string, note: string, core = false): PowerPick => {
  const entry = glossary[id];
  return { id, name: entry?.name ?? id, effect: entry?.effect ?? "", rarity: entry?.rarity as PowerPick["rarity"], note, ...(core ? { core: true } : {}) };
};

export default edition(
  {
    revision: { version: "1.2.3", patch: "7.12", reviewedAt: "2026-12-28" },
    powers: [
      pickPower("P0111", "매 라운드 주문 마나를 회복해 구르기를 부담 없이 써서 추가 공격을 이어 가기 좋습니다.", true),
      pickPower("P0112", "매 라운드 결집해 장비 장착 후 정찰과 구르기로 이어지는 공격 템포가 크게 빨라집니다.", true),
      pickPower("P0389", "장비를 장착한 아군이 +2|+2를 얻어 교전력이 오르고 첫 공격에서 살아남기 쉬워집니다.", true),
      pickPower("P0075", "매 라운드 마나 보석을 얻어 베인과 장비, 주문을 함께 전개하는 속도가 크게 빨라집니다."),
      pickPower("P0074", "매 턴 처음 쓰는 베인이나 장비 유닛을 복사해 공격 횟수와 레벨 업 조건을 빠르게 채웁니다."),
      pickPower("P0090", "3성 황금 뒤집개 등으로 키워드가 늘어난 아군의 능력치가 함께 크게 오릅니다."),
      pickPower("P0113", "구르기를 비롯한 주문 비용을 줄여 한 라운드에 여러 번 행동하기 편해집니다."),
      pickPower("P0084", "생성되는 구르기와 황금 뒤집개의 비용을 1씩 줄여 마나 효율이 크게 좋아집니다."),
    ],
    powersNote: "일회용 카드나 손패가 너무 많아지는 능력은 매 라운드 생성되는 구르기와 황금 뒤집개 때문에 손패가 넘칠 수 있으니 주의하세요.",
    powerRefs: [sources.riotPowers],
    overview: {
      headline: "구르기로 공격을 한 번 더 여세요",
      intro:
        "일반 공격을 마친 뒤 장비를 장착할 아군에게 구르기를 써서 공격 횟수를 늘리세요.",
      win: "베인이 소환된 상태에서 아군이 4번 공격하면 레벨 업합니다. 레벨 업하면 매 라운드 생성되는 구르기의 비용이 0이 되어 추가 공격을 계속 열기 쉽습니다.",
    },
    tactics: [
      [
        "첫 손패",
        "굳건한 엘킨과 열성적인 기동대 기사를 우선 남겨 초반부터 장비를 장착하고 공격할 아군을 확보하세요. 물고기 싸움은 비용이 3이라 상대 핵심 유닛을 바로 잘라야 할 때만 남기는 편이 좋습니다.",
      ],
      [
        "운영 주의점",
        "첫 전투에서 살아남을 만큼 튼튼한 유닛으로 공격해야 그 뒤 구르기로 안전하게 한 번 더 공격할 수 있습니다.",
      ],
    ],
    growth: [
      [
        "2성 어둠 사냥꾼",
        "시작 마나가 1 늘어나 초반부터 베인과 장비를 함께 쓰기 편해집니다. 아군이 장비를 장착할 때마다 그 라운드에 정찰을 얻어 한 라운드에 여러 번 공격하며 레벨 업을 앞당길 수 있습니다.",
      ],
      [
        "3성 무슨 쓸모가 있을 텐데... II",
        "1성과 같은 조건으로 황금 뒤집개를 생성하지만 3성에서는 무작위 키워드 하나가 추가로 붙습니다. 공격할 아군에게 장착할 때마다 키워드까지 함께 챙길 수 있어 교전력이 올라갑니다.",
      ],
    ],
    builds: [
      {
        title: "별에게 선택받은 자 / 죽음의 항거",
        condition: "6성 전후 / 유물 슬롯 3개",
        priority: "consensus",
        additionalSources: [regional],
        slots: ["R0058", "R0059"],
        alternateSource: { anchor: "pre-c6-scaling-combatant", star: 6 },
        choices: [
          {
            pick: 1,
            options: ["R0097", "R0113"],
            starGuide: {
              star: 6,
              beforeLabel: "6성 이전",
              before: "공포분쇄 도끼의 가속 효과로 공격할 때마다 영혼이 쌓입니다. 공격력이 10에 도달하면 별에게 선택받은 자로 압도와 재생, 도전자를 얻습니다.",
              after: "공격할 때마다 그 라운드 동안 공격력이 4씩 올라 무기 강화 조건을 채우기 쉽습니다. 숨겨진 고서로 주문 마나를 채워 구르기로 다시 공격하세요.",
            },
          },
        ],
        tip: "죽음의 항거를 장착한 베인은 공격 중에 피해를 입지 않습니다. 구르기로 베인을 지정해 운명을 발동하고 황금 뒤집개를 장착하세요.",
      },
      {
        title: "구인수의 격노검 / 로렌트가 무기 보관인",
        condition: "유물 슬롯 3개",
        priority: "accessible",
        slots: ["R0024", "R0023", "R0015"],
        tip: "로렌트가 무기 보관인의 도전자로 약한 적을 끌어내며 구르기로 반복 공격하세요. 사라진 양피지로 채운 주문 마나를 보태면 구인수의 격노검 능력치를 안정적으로 쌓을 수 있습니다.",
      },
      {
        title: "죽음의 항거 / 숨겨진 고서 / 별에게 선택받은 자",
        adventures: ["zoe"],
        zoeEvidence: "guides",
        condition: "10성 조이 모험",
        priority: "consensus",
        slots: ["R0059", "R0113", "R0058"],
        communitySources: [zoeSource(4, 6, 807), zoePost(682887), zoePost(677810), { title: "RuneterraRelics", url: "https://runeterrarelics.com/champions/vayne/#build-optimal-aggression" }, { title: "YouTube", url: "https://www.youtube.com/watch?v=j1NJSlIznzE" }],
        tip: "베인을 낸 뒤 숨겨진 고서로 회복한 주문 마나로 구르기를 쓰세요. 공격 중에는 베인이 피해를 받지 않으니 큰 포로가 막아도 안전합니다.",
      },
    ],
  },
  {
    wiki,
    relicGuide,
    regional,
    cardSet: {
      title: "Data Dragon 카드",
      url: "https://dd.b.pvp.net/7_12_0/set6cde/ko_kr/data/set6cde-ko_kr.json",
    },
  },
);
