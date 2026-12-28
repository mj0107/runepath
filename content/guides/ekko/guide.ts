import { zoePost, zoeSource } from "@/content/adventures/zoe-source";
import { edition } from "../edition";
import powerGlossary from "@/content/glossary/powers.generated.json";
import { sources } from "@/content/sources";
import type { PowerPick } from "../types";
import wiki from "@/content/sources/wiki/ekko.json";
import relicGuide from "@/content/sources/runeterra-relics/ekko.json";
import regional from "@/content/sources/dcinside/680510.json";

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
    revision: { version: "1.2.3", patch: "7.12", reviewedAt: "2026-12-28" },
    overview: {
      headline: "예언한 유닛을 바로 뽑으세요",
      intro:
        "예언으로 강화할 유닛을 찾고 에코의 타격으로 얻은 시간의 속임수로 다시 예언을 이어 갑니다.",
      win: "4번 이상 예언하면 에코가 레벨 업하고 덱에 시공간 붕괴 3장을 생성합니다. 레벨 업하면 타격 시 만드는 일회용 시간의 속임수의 비용이 0이 됩니다.",
    },
    tactics: [
      [
        "첫 손패",
        "1비용 추락하는 고양이로 초반 전장을 채우며 덱에 마공석 수정을 심고 반복 개선은 복사할 추종자가 있을 때 챙겨 두세요. 드롭보더는 손에 남기기보다 덱으로 돌려보내야 예언으로 발견했을 때 무료로 소환됩니다.",
      ],
      [
        "운영 주의점",
        "예언으로 덱 맨 위에 올려둔 카드를 뽑기 전에 다시 예언하면 덱이 섞여 순서가 바뀝니다. 원하는 카드를 고른 뒤에는 카드를 먼저 뽑고 다음 예언을 쓰세요.",
      ],
    ],
    growth: [
      [
        "2성 Z 드라이브 공진",
        "시작 마나가 1 늘고 생성된 모든 카드의 비용이 1 줄어듭니다. 에코의 타격으로 얻는 시간의 속임수와 반복 개선 복사본, 시공간 붕괴를 훨씬 가볍게 돌릴 수 있습니다.",
      ],
      [
        "3성 가능성의 갈래 II",
        "예언에서 유닛을 발견할 때 부여하는 강화가 1성의 +1|+1에서 +2|+2와 무작위 키워드 하나로 올라갑니다. 예언을 몇 번만 돌려도 덱 전체의 유닛이 묵직한 능력치와 키워드를 갖추게 됩니다.",
      ],
    ],
    builds: [
      {
        adventures: ["zoe"],
        zoeTip: "예언으로 다음에 쓸 저비용 주문을 찾으세요. 생성된 주문으로 에코를 강화하면 증강과 운명이 함께 발동합니다. 공격력이 10에 이르면 도전자로 적 챔피언을 끌어오세요.",
        title: "이글거리는 광휘 / 메아리치는 영혼",
        condition: "유물 슬롯 3개",
        priority: "general",
        additionalSources: [zoeSource(3, 4, 155)],
        slots: ["R0123", "R0061", "R0058"],
        tip: "이글거리는 광휘로 비용이 줄고 카드 뽑기가 붙은 주문과 메아리치는 영혼의 챔피언 주문으로 예언을 계속 돌리세요. 생성 카드와 아군 지정 주문이 이어지면서 별에게 선택받은 자의 증강과 운명으로 에코의 능력치가 빠르게 올라갑니다.",
      },
      {
        adventures: ["zoe"],
        zoeEvidence: "guide",
        zoeTip: "예언에 주문 마나를 먼저 쓰고 에코를 내서 다시 채우세요. 에코가 레벨 업하기 전에도 주문 마나를 비워 두면 숨겨진 고서로 한 번 더 채워 포로를 상대할 주문을 쓸 수 있습니다.",
        title: "별에게 선택받은 자 / 숨겨진 고서",
        condition: "4성 추천 / 유물 슬롯 3개",
        stage: { star: 4, reason: "4성은 라운드 시작에만 주문 마나를 채웁니다. 숨겨진 고서가 있으면 주문 마나를 먼저 쓴 뒤 에코를 내거나 레벨 업할 때 다시 채울 수 있습니다." },
        priority: "consensus",
        additionalSources: [zoePost(682887), zoeSource(2, 6, 156)],
        slots: ["R0058", "R0113", "R0061"],
        tip: "숨겨진 고서로 에코를 소환하거나 레벨 업할 때마다 주문 마나를 회복하세요. 메아리치는 영혼의 저렴한 챔피언 주문으로 예언과 아군 지정을 이어 가면 별에게 선택받은 자 조건도 금세 채워집니다.",
      },
      {
        title: "수호자의 서약 / 별 보석",
        condition: "6성 추천 / 유물 슬롯 3개",
        stage: { star: 6, reason: "예언에서 발견한 유닛의 능력치가 두 배가 됩니다. 수호자의 서약으로 이미 능력치를 두 배로 늘린 챔피언을 찾아보세요." },
        priority: "general",
        slots: ["R0064", "R0043", "R0043"],
        tip: "에코를 내고 예언으로 2레벨 챔피언을 찾으세요. 에코가 전장에 있으면 별 보석 두 개로 다른 챔피언의 비용이 4 줄어듭니다.",
      },
    ],
    powers: [
      pickPower(
        "P0074",
        "매 턴 처음 사용하는 카드를 복사합니다. 시간의 속임수나 시공간 붕괴를 두 번씩 돌려 예언 횟수와 전장 전개 속도를 크게 끌어올립니다.",
        true,
      ),
      pickPower(
        "P0112",
        "매 라운드 결집해 공격 토큰을 얻습니다. 에코의 타격으로 생성하는 일회용 시간의 속임수를 더 자주 확보할 수 있습니다.",
      ),
      pickPower(
        "P0115",
        "소환한 아군의 키워드를 전장 전체에 나눕니다. 3성 가능성의 갈래 II로 무작위 키워드를 얻은 유닛을 소환할 때 화력이 크게 늡니다.",
      ),
      pickPower(
        "P0084",
        "생성된 카드의 비용을 1 더 줄여 2성 Z 드라이브 공진과 중첩됩니다. 반복 개선 복사본과 시간의 속임수, 시공간 붕괴를 훨씬 가볍게 돌릴 수 있습니다.",
        true,
      ),
      pickPower(
        "P0111",
        "매 라운드 주문 마나를 회복합니다. 초반부터 예언 주문과 드로우를 이어 가며 에코 레벨 업 조건을 빠르게 채우기 좋습니다.",
        true,
      ),
      pickPower(
        "P0113",
        "주문 비용을 1 줄여 덱에 든 예언 주문과 시간의 속임수를 한 라운드에 여러 장 쓰기 수월해집니다.",
      ),
      pickPower(
        "P0223",
        "직전에 사용한 일회용이 아닌 카드의 복사본을 다음 라운드에 다시 받아, 추가 드로우 없이도 예언과 반복 개선 연계를 이어 갈 수 있습니다.",
      ),
    ],
    powersNote:
      "예언으로 덱 맨 위에 올려둔 카드를 뽑기 전에 다른 예언 효과를 다시 발동하면 덱이 섞여 순서가 바뀝니다. 원하는 카드를 고른 뒤에는 먼저 뽑고 다음 예언을 이어 가세요.",
    powerRefs: [sources.riotPowers],
  },
  {
    wiki,
    relicGuide,
    regional,
    cardSet: {
      title: "Data Dragon 카드",
      url: "https://dd.b.pvp.net/7_12_0/set4/ko_kr/data/set4-ko_kr.json",
    },
  },
);
