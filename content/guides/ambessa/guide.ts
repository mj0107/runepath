import { zoePost, zoeSource } from "@/content/adventures/zoe-source";
import { edition } from "../edition";
import powerGlossary from "@/content/glossary/powers.generated.json";
import { sources } from "@/content/sources";
import type { PowerPick } from "../types";
import wiki from "@/content/sources/wiki/ambessa.json";
import relicGuide from "@/content/sources/runeterra-relics/ambessa.json";
import regional from "@/content/sources/dcinside/680508.json";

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

const powers: readonly PowerPick[] = [
  pickPower(
    "P0112",
    "매 라운드 결집하므로 공격 횟수를 빠르게 채워 암베사를 레벨 업시키고 군사 훈련 강화도 쉴 틈 없이 쌓을 수 있습니다.",
    true,
  ),
  pickPower(
    "P0069",
    "군사 훈련으로 공격력이 오른 같은 이름 유닛이 소환 즉시 최약인 적을 타격해 전장을 정리합니다. 징병으로 복사한 유닛과도 잘 맞습니다.",
    true,
  ),
  pickPower(
    "P0084",
    "2성 진형 훈련이 매 라운드 손에 만들어 주는 징병의 비용이 줄어듭니다. 초반부터 같은 이름 유닛을 부담 없이 복사하기 좋습니다.",
    true,
  ),
  pickPower(
    "P0062",
    "암베사를 내면 하루살이 복사본이 함께 소환되어 첫 공격부터 같은 이름 강화와 공격 횟수를 두 배로 챙길 수 있습니다.",
  ),
  pickPower(
    "P0111",
    "매 라운드 주문 마나가 회복되어 유닛을 전개하면서도 징병이나 교활한 휩쓸기에 쓸 마나를 넉넉히 남길 수 있습니다.",
  ),
  pickPower(
    "P0101",
    "게임 시작 시 2비용 유닛이 바로 전장에 나와 첫 라운드부터 공격과 징병 대상 확보가 한결 수월해집니다.",
  ),
];

const powersNote =
  "군사 훈련의 효율은 같은 이름의 유닛이 반복해서 공격할 때 높아집니다. 무작위 추종자를 매번 소환하거나 전장 칸을 쉽게 채워 버리는 능력은 복사본을 꺼낼 자리를 막을 수 있으니 주의하세요.";

export default edition(
  {
    revision: { version: "1.2.3", patch: "7.12", reviewedAt: "2026-12-28" },
    overview: {
      headline: "같은 이름의 유닛을 모아 공격하세요",
      intro:
        "같은 유닛을 여러 장 확보해 반복해서 공격하면 전장과 덱의 복사본까지 함께 강해집니다.",
      win: "아군으로 5번 이상 공격하면 암베사가 레벨 업합니다. 레벨 업하면 매 라운드 처음으로 적을 처치할 때마다 결집해 공격을 이어 갈 수 있습니다.",
    },
    tactics: [
      [
        "첫 손패",
        "초반 공격 횟수를 채울 1비용 매디와 아군에게 선제공격을 주는 군단 군악대를 우선 남기세요. 교활한 휩쓸기는 1비용으로 적을 기절시키고 파멸의 일격까지 만들어 주므로 수비와 제거가 필요할 때 든든합니다.",
      ],
      [
        "모험 중 선택",
        "새 추종자를 늘리기보다 자주 공격하는 기존 유닛의 복사본을 고르는 편이 좋습니다. 같은 이름의 유닛이 많을수록 군사 훈련의 강화 효율이 높아집니다.",
      ],
    ],
    growth: [
      [
        "2성 진형 훈련",
        "시작 마나가 1 늘고 매 라운드 시작 시 손에 징병이 생성됩니다. 이미 징병을 들고 있으면 비용이 1 줄어들어 같은 이름의 유닛을 전장에 복사하기 쉬워집니다.",
      ],
      [
        "3성 군사 훈련 II",
        "1성에서는 공격 시 같은 이름 아군에게 +1|+0만 주지만 3성에서는 +1|+1로 체력까지 함께 오릅니다. 공격을 반복해도 아군이 교전에서 훨씬 오래 버팁니다.",
      ],
    ],
    builds: [
      {
        adventures: ["zoe"],
        zoeEvidence: "guide",
        zoeTip: "마지막 전투에서는 까마귀 군대로 약탈을 발동할 수 없습니다. 암베사를 원래 비용으로 낼 마나를 모으고 찾아낸 행운으로 뽑은 카드를 바로 쓰세요.",
        title: "스웨인의 까마귀 군대 / 장전된 화약",
        condition: "6성 추천 / 유물 슬롯 3개",
        stage: { star: 6, reason: "공격력 합계가 10 이상이면 적 뒷줄에서 가장 강한 유닛을 처치합니다. 장전된 화약으로 암베사를 일찍 내서 공격에 보태세요." },
        priority: "consensus",
        additionalSources: [zoeSource(3, 6, 49), regional],
        slots: ["R0104", "R0065", "R0062"],
        tip: "스웨인의 까마귀 군대가 게임 시작 시 적 넥서스에 피해를 줘 장전된 화약의 약탈 조건을 바로 채웁니다. 비용이 줄어든 암베사를 일찍 꺼내 첫 공격부터 같은 이름 강화를 쌓으세요.",
      },
      {
        title: "별벼림 건틀릿 / 챔피언의 지갑 / 유령 가위",
        adventures: ["zoe"],
        zoeEvidence: "guides",
        condition: "10성 조이",
        priority: "consensus",
        additionalSources: [zoePost(682887), zoeSource(2, 6, 51)],
        slots: ["R0082", "R0135", "R0092"],
        communitySources: [
          regional,
          { title: relicGuide.title, url: relicGuide.url + "#build-zoe-high-difficulty-specialist" },
        ],
        tip: "챔피언의 지갑과 유령 가위로 암베사의 공격력이 9가 되면 별벼림 건틀릿으로 시작 마나를 1 더 받습니다. 도전자로 약한 적을 끌어와 처치하세요. 동전 두 장으로 마나를 회복해 다음 공격을 준비하세요.",
      },
      {
        title: "찾아낸 행운 / 완성형 마공학 핵",
        condition: "4성 추천 / 유물 슬롯 3개",
        stage: { star: 4, reason: "완성형 마공학 핵이 만드는 업그레이드로 아군을 지정할 때마다 보호막도 함께 줄 수 있습니다." },
        priority: "general",
        slots: ["R0062", "R0125", "R0114"],
        tip: "칠흑의 방패가 부여하는 주문 방어막으로 암베사를 처치하려는 적 주문을 막아 내세요. 완성형 마공학 핵과 찾아낸 행운으로 암베사를 키우면 다음 공격까지 안정적으로 이어 갑니다.",
      },
    ],
    powers,
    powersNote,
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
