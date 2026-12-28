import { zoePost, zoeSource } from "@/content/adventures/zoe-source";
import { edition } from "../edition";
import powerGlossary from "@/content/glossary/powers.generated.json";
import type { PowerPick } from "../types";
import { sources } from "@/content/sources";
import wiki from "@/content/sources/wiki/zoe.json";
import relicGuide from "@/content/sources/runeterra-relics/zoe.json";
import regional from "@/content/sources/dcinside/680512.json";

const glossary = powerGlossary as Record<string, { name: string; effect: string; rarity: string }>;
const pickPower = (id: string, note: string, core = false): PowerPick => {
  const entry = glossary[id];
  return { id, name: entry?.name ?? id, effect: entry?.effect ?? "", rarity: entry?.rarity as PowerPick["rarity"], note, ...(core ? { core: true } : {}) };
};

export default edition(
  {
    revision: { version: "1.2.5", patch: "7.12", reviewedAt: "2026-12-28" },
    overview: {
      headline: "서로 다른 이름의 카드를 사용하세요",
      intro:
        "조이로 적 넥서스를 타격해 카드를 확보하고 서로 다른 카드를 써서 레벨 업하세요.",
      win: "조이가 소환된 상태에서 이름이 다른 카드를 10장 사용하면 레벨 업합니다. 레벨 업하면 이후 아군을 소환할 때마다 그 아군의 키워드가 전장의 모든 아군에게 공유됩니다.",
    },
    tactics: [
      [
        "첫 손패",
        "우주의 그림꾼으로 비용 3 이하 천상 카드를 일찍 기원하고 반짝이는 개구쟁이를 함께 남겨 천상 카드 등장 시 0비용으로 전개하세요. 헤롱헤롱쿨쿨방울은 적 하나를 기절시키면서 통통별까지 만들어 서로 다른 카드 이름 두 개를 채우기 좋습니다.",
      ],
      [
        "운영 주의점",
        "기원으로 천상 카드를 고를 때는 이미 사용한 이름과 남은 마나 비용을 함께 확인하세요.",
      ],
    ],
    growth: [
      [
        "2성 천상의 전령",
        "시작 마나가 1 늘어나 초반부터 조이와 기원 카드를 함께 돌리기 편해집니다. 기원이나 시현을 할 때마다 모든 아군이 +1|+0을 얻어 포착 불가인 조이의 넥서스 압박과 전장 화력이 같이 올라갑니다.",
      ],
      [
        "3성 반짝반짝! II",
        "모든 천상 카드에 붙는 무작위 아이템이 1성의 1개에서 3성의 2개로 늘어납니다. 기원으로 뽑는 저비용 천상 카드도 높은 효율을 내어 중후반까지 전장 싸움에서 밀리지 않습니다.",
      ],
    ],
    builds: [
      {
        adventures: ["zoe"],
        zoeTip: "다시 받기로 저렴한 카드 생성 능력을 찾고 고비용 천상 카드를 기원해 조이 레벨 업을 앞당기세요. 잠꾸러기 방울방울과 기원 제압기로 매 라운드 포로부터 지우고 키워드로 밀면 됩니다.",
        title: "메아리치는 영혼 / 우주 멍멍이!!!",
        condition: "6성 추천 / 유물 슬롯 3개",
        stage: { star: 6, reason: "기원한 카드의 비용이 절반으로 줄어듭니다. 예를 들어 비용이 7이면 4가 됩니다. 우주 멍멍이!!!로 비용이 높은 천상 카드를 골라도 일찍 쓸 수 있습니다." },
        priority: "general",
        additionalSources: [zoeSource(1, 6, 974)],
        slots: ["R0061", "R0180", "R0115"],
        tip: "사기 주사위의 다시 받기로 저렴한 카드 생성 능력을 찾고 메아리치는 영혼으로 조이 주문을 자주 돌리세요. 우주 멍멍이!!!로 아우렐리온 솔 카드까지 포함한 고비용 천상 카드를 기원하면 서로 다른 이름의 카드를 빠르게 채울 수 있습니다.",
      },
      {
        title: "수호자의 서약 / 별 보석",
        condition: "유물 슬롯 3개",
        priority: "general",
        slots: ["R0064", "R0043", "R0043"],
        tip: "수호자의 서약으로 덱에 2레벨 챔피언 5장을 섞어 넣으세요. 별 보석 두 개로 비용이 4 줄어든 서로 다른 챔피언들을 차례로 내면 조이 레벨 업과 전장 마무리를 한꺼번에 노릴 수 있습니다.",
      },
      {
        title: "별에게 선택받은 자 / 현상금 사냥꾼의 명성 / 감시자의 판금",
        condition: "낮은 성급 추천 / 유물 슬롯 3개",
        stage: { star: 6, before: true, reason: "현상금 사냥꾼의 명성으로 조이의 체력을 늘려 두면 피해를 버티며 감시자의 판금으로 능력치와 키워드를 얻기 쉽습니다." },
        priority: "accessible",
        slots: ["R0058", "R0027", "R0159"],
        tip: "골드 200마다 조이가 +1|+1을 얻습니다. 상점에서 골드를 쓰기 전에 조이가 다음 전투에서 피해를 버틸 수 있는지 확인하세요.",
      },
      {
        title: "신비로운 유성 / 재생하는 힘 / 대천사의 지팡이",
        condition: "주문으로 적 제거 / 유물 슬롯 3개",
        priority: "alternative",
        slots: ["R0046", "R0161", "R0013"],
        tip: "매 라운드 신비로운 유성으로 만든 혜성 낙하로 가장 위협적인 적을 소멸시키세요. 재생하는 힘은 라운드마다 처음 쓰는 비용 6 이상 주문의 마나를 돌려줍니다. 아이템으로 혜성 낙하의 비용이 5 이하로 줄면 마나를 돌려받지 못합니다.",
      },
      {
        title: "이퀄라이저 미사일 / 임시 아수라장 / 대천사의 지팡이",
        adventures: ["zoe"],
        condition: "10성 조이 모험",
        priority: "adventure",
        slots: ["R0178", "R0162", "R0013"],
        communitySources: [zoeSource(3, 4, 983, 986)],
        tip: "조이를 강화하기 전에 손에서 내서 최강인 적의 능력치를 조이만큼 낮추세요. 임시 아수라장으로 받은 일회용 카드 중 이름이 다른 카드부터 써서 레벨 업을 앞당기세요.",
      },
      {
        title: "우주 멍멍이!!! / 내면의 야수 / 대천사의 지팡이",
        adventures: ["zoe"],
        zoeEvidence: "guide",
        condition: "10성 조이 모험",
        priority: "adventure",
        slots: ["R0180", "R0080", "R0013"],
        communitySources: [zoePost(682887), zoeSource(1, 6, 971)],
        tip: "조이를 손에서 사용해 비용 7 이상인 천상 카드를 기원하세요. 매 라운드 회복하는 주문 마나로 서로 다른 주문을 써서 조이를 레벨 업시키고 아군에게 키워드를 나눠 주세요.",
      },
    ],
    powers: [
      pickPower(
        "P0084",
        "기원과 천상 카드로 생성한 카드의 비용을 줄여 조이 레벨 업과 전개를 앞당깁니다.",
        true,
      ),
      pickPower(
        "P0113",
        "기원 주문과 천상 주문의 비용을 함께 낮춰 한 라운드에 여러 이름의 카드를 쓰기 쉬워집니다.",
        true,
      ),
      pickPower(
        "P0111",
        "매 라운드 주문 마나를 회복해 초반부터 기원 주문과 조이 주문을 안정적으로 돌릴 수 있습니다.",
      ),
      pickPower(
        "P0104",
        "매 라운드 일회용 단검을 생성해 조이 레벨 업에 필요한 카드 이름 수를 쉽게 채울 수 있습니다.",
      ),
      pickPower(
        "P0106",
        "비용이 0인 일회용 모조품으로 카드 이름 수를 채우고 원하는 천상 카드를 덱에 복사할 수 있습니다.",
      ),
      pickPower(
        "P0075",
        "마나 보석을 빠르게 늘려 고비용 천상 카드와 여러 카드를 같은 라운드에 전개하기 좋아집니다.",
      ),
      pickPower(
        "P0074",
        "매 턴 첫 기원 카드나 핵심 주문을 복사해 전장 압박과 카드 수급을 동시에 높입니다.",
      ),
      pickPower(
        "P0116",
        "소환한 아군에게 무작위 키워드가 붙어 조이 레벨 업 이후 키워드 공유 효율이 크게 오릅니다.",
      ),
      pickPower(
        "P0090",
        "키워드당 능력치가 올라 조이 레벨 업 효과와 천상 유닛들의 키워드 시너지를 극대화합니다.",
      ),
      pickPower(
        "P0115",
        "조이가 레벨 업하기 전이나 제거된 상황에도 소환한 아군의 키워드를 전체에 공유할 수 있습니다.",
      ),
    ],
    powersNote:
      "생성된 카드 비용 감소나 저비용 일회용 카드를 우선 고르고, 이미 사용한 카드와 같은 이름만 반복하는 능력은 레벨 업 속도가 늦어지므로 피하세요.",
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
