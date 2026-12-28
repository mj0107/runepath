import { zoeSource } from "@/content/adventures/zoe-source";
import { edition } from "../edition";
import { sources } from "@/content/sources";
import powerGlossary from "@/content/glossary/powers.generated.json";
import type { PowerPick } from "../types";
import wiki from "@/content/sources/wiki/diana.json";
import relicGuide from "@/content/sources/runeterra-relics/diana.json";
import regional from "@/content/sources/dcinside/680512.json";

const glossary = powerGlossary as Record<
  string,
  { name: string; effect: string; rarity: string }
>;

const pickPower = (id: string, note: string, core = false): PowerPick => {
  const { name, effect, rarity } = glossary[id] ?? {
    name: id,
    effect: "",
    rarity: "일반급",
  };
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
    revision: { version: "1.2.3", patch: "7.12", reviewedAt: "2026-12-27" },
    overview: {
      headline: "저비용 카드로 어스름을 여세요",
      intro:
        "먼저 낼 저비용 카드로 어스름 조건을 채운 뒤 다이애나를 내 도전자로 약한 적을 끌어내세요.",
      win: "어스름 효과를 네 번 이상 발동시키면 다이애나가 레벨 업합니다. 레벨 업하면 어스름이 발동할 때마다 이 라운드에 +2|+0과 도전자를 함께 얻습니다.",
    },
    tactics: [
      [
        "첫 손패",
        "어스름을 열어 줄 황혼꽃잎 가루를 만드는 루나리 황혼소환사와 첫 카드로 쓰기 좋은 1비용 정렬된 천상을 우선 남기세요. 루나리 그림자사냥꾼은 어스름으로 포착 불가를 얻어 초반부터 적 넥서스를 안전하게 압박하기 좋습니다.",
      ],
      [
        "운영 주의점",
        "어스름 유닛을 그 라운드의 첫 카드로 내면 어스름 효과가 켜지지 않아 공격력과 키워드 강화를 놓칩니다. 반드시 저렴한 주문이나 다른 유닛을 먼저 사용해 조건을 열어 두세요.",
      ],
    ],
    growth: [
      [
        "2성 황혼의 제물",
        "시작 마나가 1 늘고 매 라운드 첫 카드를 쓸 때마다 마나를 1 돌려받습니다. 1비용 카드로 어스름을 열어도 마나가 줄지 않아 첫 라운드부터 곧바로 다이애나를 어스름 상태로 소환할 수 있습니다.",
      ],
      [
        "3성 추방자의 검 II",
        "1성의 어스름 +2|+0 효과에 선제공격까지 더해집니다. 이미 선제공격이 달린 아군은 대신 추가 공격을 얻으므로 다이애나를 어스름으로 내면 한 번의 공격에 두 차례 타격합니다.",
      ],
    ],
    builds: [
      {
        title: "메아리치는 영혼 / 별에게 선택받은 자",
        condition: "유물 슬롯 3개",
        priority: "general",
        slots: ["R0061", "R0058", "R0113"],
        tip: "메아리치는 영혼으로 비용이 줄어든 챔피언 주문과 숨겨진 고서의 주문 마나로 매 라운드 어스름을 먼저 여세요. 별에게 선택받은 자의 운명과 증강으로 키운 다이애나가 적 전장을 단숨에 뚫어 냅니다.",
      },
      {
        title: "대장군의 대책 / 대천사의 지팡이",
        condition: "유물 슬롯 3개",
        priority: "accessible",
        slots: ["R0020", "R0013", "R0025"],
        tip: "대천사의 지팡이로 회복한 주문 마나로 대장군의 대책이 주는 챔피언 주문을 먼저 써서 어스름을 여세요. 트롤 왕의 왕관으로 모든 아군에게 압도가 붙어 추가 공격의 초과 피해가 그대로 적 넥서스에 들어갑니다.",
      },
      {
        title: "완전한 채비 / 콜필드의 전투 망치",
        condition: "3성 추천 / 유물 슬롯 3개",
        stage: { star: 3, reason: "콜필드의 전투 망치 두 개로 공격력을 4 높이고 완전한 채비로 압도를 얻습니다. 방어하는 적을 쓰러뜨리고 남은 피해가 넥서스에 들어갑니다." },
        priority: "accessible",
        slots: ["R0089", "R0003", "R0003"],
        tip: "다른 카드를 먼저 써서 어스름 조건을 채운 다음 다이애나를 내세요. 도전자로 체력이 낮은 적을 끌어내면 압도로 더 큰 피해를 줄 수 있습니다.",
      },
      {
        title: "별에게 선택받은 자 / 메아리치는 영혼 / 이글거리는 광휘",
        adventures: ["zoe"],
        condition: "10성 조이 모험",
        priority: "adventure",
        slots: ["R0058", "R0061", "R0123"],
        communitySources: [zoeSource(1, 3, 154)],
        tip: "비용이 줄어든 주문부터 써서 어스름을 준비하고 다이애나를 내세요. 도전자로 포로를 끌어오면 선제공격으로 반격을 받기 전에 처치할 수 있습니다.",
      },
    ],
    powers: [
      pickPower(
        "P0074",
        "매 턴 처음으로 사용하는 카드를 복사해 어스름을 여는 전개와 핵심 카드 활용에 모두 큰 도움이 됩니다.",
        true,
      ),
      pickPower(
        "P0112",
        "매 라운드 결집해 공격할 수 있어 선제공격과 추가 공격을 얻는 다이애나로 적을 끊임없이 압박하기 좋습니다.",
        true,
      ),
      pickPower(
        "P0111",
        "매 라운드 주문 마나를 채워 주므로 어스름을 열기 위한 주문을 부담 없이 먼저 쓸 수 있습니다.",
        true,
      ),
      pickPower(
        "P0113",
        "주문 비용이 줄어들어 어스름 조건을 가볍게 채우고 같은 라운드에 다이애나나 다른 어스름 유닛을 이어 내기 좋습니다.",
        true,
      ),
      pickPower(
        "P0104",
        "매 라운드 일회용 단검을 얻어 손패를 아끼면서도 손쉽게 어스름 조건을 열 수 있습니다.",
      ),
      pickPower(
        "P0106",
        "매 라운드 비용이 0인 일회용 모조품으로 어스름을 열면서 덱에 핵심 카드를 더 늘릴 수 있습니다.",
      ),
      pickPower(
        "P0180",
        "어스름을 열기 위해 주문을 쓸 때마다 주문 마나를 1 돌려받아 연속 전개에 여유가 생깁니다.",
      ),
    ],
    powersNote:
      "모험 중에는 비용이 높은 카드만 고르지 마세요. 매 라운드 첫 카드로 낼 저비용 주문이나 유닛이 부족해지면 어스름 효과를 제때 켜기 어렵습니다.",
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
