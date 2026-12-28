import { zoePost, zoeSource } from "@/content/adventures/zoe-source";
import { edition } from "../edition";
import wiki from "@/content/sources/wiki/yuumi.json";
import relicGuide from "@/content/sources/runeterra-relics/yuumi.json";
import regional from "@/content/sources/dcinside/652163.json";
import powerGlossary from "@/content/glossary/powers.generated.json";
import type { PowerPick } from "../types";
import { sources } from "@/content/sources";

const glossary = powerGlossary as Record<string, { name: string; effect: string; rarity: string }>;
const pickPower = (id: string, note: string, core = false): PowerPick => {
  const entry = glossary[id];
  return { id, name: entry?.name ?? id, effect: entry?.effect ?? "", rarity: entry?.rarity as PowerPick["rarity"], note, ...(core ? { core: true } : {}) };
};

export default edition(
  {
    revision: { version: "1.1.6", patch: "7.12", reviewedAt: "2026-12-28" },
    overview: {
      headline: "오래 살아남을 아군에게 밀착하세요",
      intro:
        "같은 아군을 매 라운드 지정해 운명으로 키우고 유미의 밀착 강화를 더하세요.",
      win: "유미 또는 유미가 밀착한 아군이 3번 공격하면 레벨 업합니다. 레벨 업하면 매 라운드 시작마다 +1|+1과 함께 주문 방어막까지 부여해 핵심 아군을 지키기 쉬워집니다.",
    },
    tactics: [
      [
        "첫 손패",
        "요들 수습 기사로 1비용 조그마한 창이나 조그마한 방패를 챙기고 산양으로 타격마다 보석을 벌어 운명 발동 수단을 넉넉히 확보하세요. 요정 새싹은 1비용 즉발 주문으로 유미를 붙일 만한 요정 유닛을 찾으면서 능력치까지 보태기 좋습니다.",
      ],
      [
        "운영 주의점",
        "한 라운드에 강화 주문을 몰아 쓰면 다음 라운드에 운명을 발동할 수단이 모자랄 수 있습니다. 1성에서는 라운드마다 한 장씩 나눠 쓰는 편이 효율적입니다.",
      ],
    ],
    growth: [
      [
        "2성 수많은 친구",
        "시작 마나가 1 늘어나고 게임 시작 시 비용이 1인 무작위 포로 둘이 바로 소환됩니다. 첫 라운드부터 유미를 밀착하거나 운명 강화를 걸 아군이 전장에 미리 깔려 있어 초반 템포가 크게 빨라집니다.",
      ],
      [
        "3성 할 수 있어 II",
        "1성의 모든 아군 운명 부여에 더해 운명을 가진 아군을 대상으로 지정할 때마다 추가로 +1|+1을 얻습니다. 라운드 첫 지정에는 운명과 3성 효과가 겹쳐 +2|+2가 오르고 이후 추가 지정에도 계속 능력치가 쌓입니다.",
      ],
    ],
    builds: [
      {
        title: "돌풍 / 완성형 마공학 핵",
        condition: "2성 이상 / 유물 슬롯 3개",
        priority: "accessible",
        slots: ["R0050", "R0125"],
        choices: [
          {
            pick: 1,
            options: ["R0151", "R0089"],
            starGuide: {
              star: 5,
              beforeLabel: "2성 이상 / 마나순환 획득 전",
              before: "2성 능력으로 포로 둘이 전장에 나오면 유미의 비용이 3에서 1로 줄어듭니다. 첫 라운드에 유미를 밀착하고 남은 마나로 강화 주문을 쓰세요.",
              after: "첫 라운드부터 마나가 3이라 비용을 줄이지 않아도 유미를 밀착할 수 있습니다. 도전자로 약한 적을 골라 압도로 넥서스에 피해를 주세요. 정찰로 한 번 더 공격할 때도 같은 방법을 쓸 수 있습니다.",
            },
          },
        ],
        tip: "매 라운드 마공학 핵 업그레이드를 유미가 밀착한 아군에게 써서 운명을 발동하세요.",
      },
      {
        title: "그림자의 사도 / 서큐버스의 낙인",
        condition: "6성 추천 / 유물 슬롯 3개",
        priority: "general",
        slots: ["R0060", "R0053", "R0079"],
        tip: "부흐루의 영혼으로 강해진 비용 1 이하 아군을 깔아 두고 그림자의 사도로 유미를 싸게 소환하세요. 서큐버스의 낙인으로 소환되는 껍데기에도 부흐루의 영혼이 적용되며 밀착 대상이 쓰러져 유미가 손으로 돌아와도 다음 아군에게 바로 붙일 수 있습니다.",
      },
      {
        title: "완성형 마공학 핵 / 완전한 채비 / 돌풍",
        adventures: ["zoe"],
        zoeEvidence: "guide",
        condition: "10성 조이 모험",
        priority: "consensus",
        slots: ["R0125", "R0089", "R0050"],
        communitySources: [zoeSource(3, 5, 964), zoePost(682887)],
        tip: "유미를 아군에게 밀착해 도전자와 압도, 정찰을 부여하세요. 마공학 핵 업그레이드로 운명을 발동한 뒤 정찰 공격으로 포로를 끌어오고, 두 번째 공격에는 다른 아군도 함께 보내세요.",
      },
    ],
    powers: [
      pickPower(
        "P0090",
        "유미의 밀착과 레벨 업 주문 방어막, 포로의 기본 키워드가 더해져 전장의 아군 능력치가 빠르게 불어납니다.",
        true,
      ),
      pickPower(
        "P0118",
        "보석이나 조그마한 창·조그마한 방패 같은 단일 대상 주문을 쓸 때 최약인 아군까지 함께 운명과 3성 강화를 받습니다.",
        true,
      ),
      pickPower(
        "P0109",
        "매 라운드 유미를 밀착하거나 운명 강화를 걸어 줄 비용 1 포로가 자동으로 보충됩니다.",
      ),
      pickPower(
        "P0116",
        "소환된 포로와 아군에게 무작위 키워드가 붙어 진화나 밀착과의 시너지가 커집니다.",
      ),
      pickPower(
        "P0111",
        "매 라운드 주문 마나가 회복되어 운명을 발동할 강화 주문을 끊김 없이 사용할 수 있습니다.",
      ),
      pickPower(
        "P0113",
        "강화 주문의 비용이 줄어 한 라운드에 여러 번 대상을 지정하며 3성 능력치를 쌓기 쉬워집니다.",
      ),
      pickPower(
        "P0112",
        "매 라운드 결집해 유미 또는 밀착 아군의 3회 공격 레벨 업 조건을 앞당깁니다.",
      ),
      pickPower(
        "P0067",
        "시작 마나가 늘어나 첫 라운드부터 유미 밀착과 강화 주문을 함께 전개할 수 있습니다.",
      ),
    ],
    powersNote:
      "아군을 대상으로 지정하는 단일 강화 주문이 핵심이므로, 아군을 무작위로 처치하거나 교체하는 능력은 밀착 대상과 쌓아 둔 능력치를 잃기 쉬워 피하는 편이 좋습니다.",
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
