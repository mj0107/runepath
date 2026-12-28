import { zoePost, zoeSource } from "@/content/adventures/zoe-source";
import { edition } from "../edition";
import powerGlossary from "@/content/glossary/powers.generated.json";
import { sources } from "@/content/sources";
import type { PowerPick } from "../types";
import wiki from "@/content/sources/wiki/aurelion-sol.json";
import relicGuide from "@/content/sources/runeterra-relics/aurelion-sol.json";
import regional from "@/content/sources/dcinside/680512.json";

const glossary = powerGlossary as Record<
  string,
  { name: string; effect: string; rarity: string }
>;

const pickPower = (id: string, note: string, core = false): PowerPick => {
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
    revision: { version: "1.2.5", patch: "7.12", reviewedAt: "2026-12-28" },
    overview: {
      headline: "생성 카드를 먼저 사용하세요",
      intro:
        "저비용 생성 카드로 손에 있는 챔피언 비용을 줄여 아우렐리온 솔을 일찍 소환합니다.",
      win: "라운드 종료 시 아군 공격력의 합이 20 이상이면 아우렐리온 솔이 레벨 업합니다. 레벨 업하면 내 모든 천상 카드의 비용이 0이 돼 후반 전장을 단숨에 장악합니다.",
    },
    tactics: [
      [
        "첫 손패",
        "챔피언과 무한 목도를 우선 남기세요. 버릴 카드가 있다면 우주의 그림꾼도 좋습니다. 기원할 때는 바로 쓸 수 있는 저비용 천상 카드를 고르세요. 그 카드를 쓰면 손에 있는 챔피언의 비용이 줄어듭니다.",
      ],
      [
        "모험 중 선택",
        "지원 챔피언과 보상은 저비용 생성 카드를 꾸준히 공급하는 쪽이 좋습니다. 생성 카드를 많이 쓸수록 아우렐리온 솔과 지원 챔피언이 전장에 더 일찍 나옵니다.",
      ],
    ],
    growth: [
      [
        "2성 우주의 창조자",
        "시작 마나가 1 늘고 내가 생성한 모든 카드에 희귀급 또는 서사급 아이템이 붙습니다. 기원으로 생성한 천상 카드와 보석의 가치가 크게 올라 초반부터 전장을 밀어붙이기 한결 편해집니다.",
      ],
      [
        "3성 별의 광휘 II",
        "생성 카드를 쓸 때마다 아군 챔피언의 비용이 1 대신 2씩 줄어듭니다. 생성 카드 몇 장만 써도 10비용 아우렐리온 솔을 초반 라운드에 곧바로 소환할 수 있습니다.",
      ],
    ],
    builds: [
      {
        adventures: ["zoe"],
        zoeEvidence: "guide",
        zoeTip: "첫 손패에 챔피언과 무한 목도를 잡고 0비용 생성 주문부터 써서 아우렐리온 솔을 일찍 낸 뒤, 라운드 종료 전에 포로를 비우세요.",
        title: "별벼림 건틀릿 / 완성형 마공학 핵",
        condition: "서사급 추천 / 생성 주문 / 유물 슬롯 3개",
        priority: "general",
        additionalSources: [zoeSource(2, 4, 104)],
        slots: ["R0082", "R0125", "R0086"],
        tip: "별벼림 건틀릿으로 시작 마나를 챙기고 완성형 마공학 핵과 주문술사의 교향곡이 만드는 무료 생성 카드를 연달아 쓰세요. 비용이 줄어든 아우렐리온 솔과 지원 챔피언을 첫 라운드부터 차례로 내기 좋습니다.",
      },
      {
        title: "별벼림 건틀릿 / 완성형 마공학 핵",
        condition: "서사급 추천 / 추가 챔피언 / 유물 슬롯 3개",
        priority: "general",
        slots: ["R0082", "R0125", "R0130"],
        tip: "완성형 마공학 핵이 만드는 카드를 써서 첫 챔피언을 빨리 내세요. 챔피언이 레벨 업하면 데마시아의 수호자가 손에 럭스를 추가합니다. 이미 럭스가 있다면 가렌을 받습니다.",
      },
      {
        title: "환술사의 문장 / 폭풍의 검 / 크라운가드 유산",
        condition: "희귀급 대체 / 유물 슬롯 3개",
        priority: "accessible",
        slots: ["R0011", "R0031", "R0001"],
        tip: "아우렐리온 솔이 레벨 업하면 폭풍의 검으로 적을 모두 기절시키고 크라운가드 유산으로 결집합니다. 공격한 뒤에 아우렐리온 솔을 내면 한 번 더 공격할 수 있습니다. 환술사의 문장으로 받은 챔피언 주문은 이번 라운드에 비용이 0입니다.",
      },
      {
        title: "주문술사의 교향곡 / 완성형 마공학 핵 / 세이렌의 부름",
        adventures: ["zoe"],
        zoeEvidence: "guide",
        condition: "서사급 추천 / 10성 조이 모험",
        priority: "adventure",
        slots: ["R0086", "R0125", "R0117"],
        communitySources: [zoePost(682887)],
        tip: "첫 손패에 챔피언과 무한 목도를 남기세요. 아군에게 마공학 핵 업그레이드를 쓰고 교향곡이 만든 주문을 이어 써서 손에 있는 이블린과 아우렐리온 솔의 비용을 줄이세요.",
      },
    ],
    powers: [
      pickPower(
        "P0084",
        "기원한 천상 카드와 보석 같은 생성 카드의 비용이 모두 1 줄어듭니다. 생성 카드를 연달아 써서 아군 챔피언의 비용을 빠르게 깎아내는 아우렐리온 솔 운영과 가장 잘 맞습니다.",
        true,
      ),
      pickPower(
        "P0104",
        "매 라운드 일회용 단검 1장을 손에 생성해 공짜로 생성 카드 사용 횟수를 채워 줍니다. 별의 광휘 효과로 챔피언 비용을 매 턴 줄이는 데 큰 도움이 됩니다.",
        true,
      ),
      pickPower(
        "P0106",
        "매 라운드 비용이 0인 일회용 모조품을 만들어 마나 부담 없이 생성 카드 사용 횟수를 늘려 줍니다. 손패에 있는 우주의 그림꾼이나 저비용 생성 카드를 덱에 복사해 두면 흐름이 끊기지 않습니다.",
        true,
      ),
      pickPower(
        "P0074",
        "매 턴 처음으로 사용하는 카드를 복사합니다. 기원 카드나 비용을 줄여 둔 챔피언을 두 번 쓸 수 있어 초반부터 전장을 압도하기 좋습니다.",
      ),
      pickPower(
        "P0075",
        "매 라운드 마나 보석을 하나 더 얻습니다. 고비용 천상 카드와 지원 챔피언을 훨씬 빠르게 전개할 수 있어 중반 이후 힘이 크게 붙습니다.",
      ),
      pickPower(
        "P0113",
        "기원한 천상 주문과 보석, 무한 목도의 비용을 줄여 한 라운드에 더 많은 생성 카드를 돌릴 수 있습니다.",
      ),
      pickPower(
        "P0111",
        "매 라운드 주문 마나를 채워 주므로 초반 유닛 전개와 천상·기원 주문 사용을 동시에 챙기기 수월합니다.",
      ),
    ],
    powersNote:
      "생성 카드로 손패가 가득 차면 다음 드로우가 사라지므로 라운드 시작 생성 능력이 겹칠 때는 저비용 생성 카드를 제때 사용해 손패 공간을 비우세요. 또한 생성 카드의 비용을 높이는 모험 규칙은 아우렐리온 솔 운영을 크게 늦추므로 주의해야 합니다.",
    powerRefs: [sources.riotPowers],
  },
  {
    wiki,
    relicGuide,
    regional,
    cardSet: {
      title: "Data Dragon 카드",
      url: "https://dd.b.pvp.net/7_12_0/set3/ko_kr/data/set3-ko_kr.json",
    },
  },
);
