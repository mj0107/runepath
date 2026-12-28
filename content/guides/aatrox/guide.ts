import { zoePost, zoeSource } from "@/content/adventures/zoe-source";
import { edition } from "../edition";
import { sources, type SourceId } from "@/content/sources";
import powerGlossary from "@/content/glossary/powers.generated.json";
import type { PowerPick } from "../types";
import wiki from "@/content/sources/wiki/aatrox.json";
import relicGuide from "@/content/sources/runeterra-relics/aatrox.json";
import regional from "@/content/sources/dcinside/680514.json";

const pickPower = (
  id: keyof typeof powerGlossary,
  note: string,
  core = false,
): PowerPick => {
  const { name, effect, rarity } = powerGlossary[id];
  return {
    id,
    name,
    effect,
    rarity: rarity as PowerPick["rarity"],
    note,
    ...(core && { core }),
  };
};

export const powers: readonly PowerPick[] = [
  pickPower(
    "P0074",
    "매 턴 처음 사용하는 다르킨 장비나 세계의 종결자를 복사해 전개 속도와 마무리 화력을 크게 끌어올립니다.",
  ),
  pickPower(
    "P0090",
    "다르킨 장비와 유물로 키워드가 빠르게 쌓이는 아트록스 덱에서 모든 아군의 공방을 고르게 키워 줍니다.",
  ),
  pickPower(
    "P0112",
    "매 라운드 공격 토큰을 얻어 장비를 든 아군으로 계속 타격하며 카드 비용을 꾸준히 줄일 수 있습니다.",
    true,
  ),
  pickPower(
    "P0389",
    "장비를 장착한 모든 아군이 +2|+2를 얻어 초반 교전부터 세계의 종결자 전까지 필드 유지력이 크게 안정됩니다.",
    true,
  ),
  pickPower(
    "P0069",
    "장비나 스탯 버프로 공격력 5 이상인 아군을 낼 때마다 즉시 적을 타격해 필드 정리와 비용 감소 효과를 동시에 챙깁니다.",
    true,
  ),
  pickPower(
    "P0111",
    "매 라운드 주문 마나를 회복해 초반 주문과 세계의 종결자를 사용할 마나 여유를 넉넉하게 확보합니다.",
  ),
  pickPower(
    "P0071",
    "압도가 붙은 다르킨 유닛들이 상대의 저비용 방어 유닛을 뚫고 적 넥서스에 직접 피해를 밀어넣습니다.",
  ),
];

export const powersNote =
  "2성 타락한 무기를 해금하면 게임 시작 시 다르킨 장비 두 장을 받습니다. 저비용 유닛이 부족할 때 과도한 준비까지 고르면 손에 장비만 쌓이기 쉬우니 피하세요. 이미 내면의 야수 유물을 쓰는 조합이라면 압도를 주는 파괴의 우선도는 낮습니다.";

export const references = {
  powers: ["riotPowers"],
} as const satisfies Record<string, readonly SourceId[]>;

export default edition(
  {
    revision: { version: "1.1.6", patch: "7.12", reviewedAt: "2026-12-28" },
    powers,
    powersNote,
    tooltipPowers: [{ id: "P0220", ...powerGlossary.P0220 }],
    powerRefs: [sources.riotPowers],
    overview: {
      headline: "장비를 든 아군으로 먼저 타격하세요",
      intro:
        "저비용 추종자에게 다르킨 장비를 장착해 타격할 때마다 손에 있는 카드 비용을 줄이세요.",
      win: "세계의 종결자 카드를 사용하면 아트록스가 레벨 업합니다. 레벨 업하면 압도를 얻고 다르킨 아군의 비용이 5 줄어듭니다.",
    },
    tactics: [
      [
        "첫 손패",
        "1비용 유닛인 버림받은 바카이와 굳건한 엘킨을 우선 남기면 첫 라운드부터 장비를 장착해 타격하기 쉽습니다. 격렬한 불협화음은 장비를 한 번 장착한 뒤에 두 번 발동하므로 초반 적 유닛을 끊을 때 유용합니다.",
      ],
      [
        "운영 주의점",
        "손에 장비만 남으면 전개할 유닛이 없어 초반에 밀립니다. 장비를 장착할 저비용 유닛을 함께 챙겨 두세요.",
      ],
    ],
    growth: [
      [
        "2성 타락한 무기",
        "시작 마나가 1 늘고 게임 시작 시 손에 무작위 다르킨 장비 두 장이 생깁니다. 첫 라운드부터 유닛을 내고 곧바로 장비를 장착해 카드 비용을 줄이기 시작할 수 있습니다.",
      ],
      [
        "3성 지옥 사슬 II",
        "장비를 장착한 아군이 타격할 때마다 손에 있는 무작위 카드 한 장의 비용이 1 대신 2씩 줄어듭니다. 아트록스와 세계의 종결자를 훨씬 일찍 낼 수 있습니다.",
      ],
    ],
    acquisition: "디시 룬테라 공략과 레딧 모두 별벼림 건틀릿에 빛나는 구를 함께 쓰는 조합을 추천합니다. RuneterraRelics와 레딧에서는 다르킨의 검도 추천합니다.",
    builds: [
      {
        title: "내면의 야수 / 별벼림 건틀릿",
        condition: "유물 슬롯 3개",
        priority: "consensus",
        slots: ["R0080", "R0082"],
        communitySources: [
          regional,
          { title: relicGuide.title, url: relicGuide.url + "#build-the-world-ender" },
          { title: "Reddit 1", url: "https://www.reddit.com/r/LegendsOfRuneterra/comments/1ypya1n/comment/19ugalu3qm6pt/" },
          { title: "Reddit 2", url: "https://www.reddit.com/r/LegendsOfRuneterra/comments/1ypya1n/comment/19uhcm3kfa741/" },
        ],
        choices: [{ pick: 1, options: ["R0147", "R0026"] }],
        tip: "다르킨의 검이나 빛나는 구를 끼면 아트록스의 체력이 5에서 8로 올라 거대 조건을 충족합니다. 별벼림 건틀릿으로 시작 마나가 늘어나니 첫 라운드부터 아군을 내고 장비를 장착하세요. 둘 다 있다면 다르킨의 검을 추천합니다. 다르킨을 사용하거나 변신시킬 때마다 그 다르킨이 가장 약한 적을 타격합니다.",
      },
      {
        title: "숨겨진 고서 / 기동대의 명령",
        condition: "유물 슬롯 3개",
        priority: "general",
        slots: ["R0113", "R0164", "R0080"],
        tip: "공격 토큰이 있는 라운드에 기동대의 명령으로 정찰을 얻은 아군만 먼저 공격시키세요. 두 번의 공격에서 장비를 장착한 아군이 타격할 때마다 세계의 종결자 비용이 줄어듭니다. 챔피언을 내면 숨겨진 고서가 주문 마나를 채워 주니 그 마나로 세계의 종결자를 사용하세요.",
      },
      {
        title: "대장군의 대책 / 감시자의 판금",
        condition: "유물 슬롯 3개",
        priority: "general",
        slots: ["R0020", "R0159", "R0019"],
        tip: "대장군의 대책으로 매 라운드 얻는 챔피언 주문을 써서 교전을 반복하세요. 피해를 버틸 때마다 감시자의 판금과 광전사의 죔쇠가 발동해 능력치가 오르고 키워드도 함께 쌓입니다.",
      },
      {
        title: "다르킨의 검 / 별벼림 건틀릿 / 내면의 야수",
        adventures: ["zoe"],
        zoeEvidence: "guide",
        condition: "10성 조이 모험",
        priority: "consensus",
        slots: ["R0147", "R0082", "R0080"],
        communitySources: [zoeSource(2, 6, 2), zoePost(682887), zoePost(681154)],
        tip: "첫 라운드부터 저비용 유닛에 장비를 달아 타격하고, 다르킨을 내거나 변신시킬 때 터지는 타격으로 포로가 변신하기 전에 끊으세요.",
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
