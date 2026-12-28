import { zoePost, zoeSource } from "@/content/adventures/zoe-source";
import { edition } from "../edition";
import powerGlossary from "@/content/glossary/powers.generated.json";
import { sources } from "@/content/sources";
import type { PowerPick } from "../types";
import wiki from "@/content/sources/wiki/darius.json";
import relicGuide from "@/content/sources/runeterra-relics/darius.json";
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

export default edition(
  {
    revision: { version: "1.2.4", patch: "7.12", reviewedAt: "2026-12-28" },
    overview: {
      headline: "라운드 첫 아군에 압도를 실으세요",
      intro:
        "매 라운드 처음 내는 아군 강화를 공격력이 높은 유닛에게 몰아주고 총 공격력 15를 맞춰 추가 공격을 노립니다.",
      win: "다리우스가 전장에 있는 상태에서 적 넥서스 체력이 시작 체력의 절반 이하가 되면 레벨 업합니다. 레벨 업하면 능력치가 10/7 압도로 뛰어올라 경기를 마무리하기 쉬워집니다.",
    },
    tactics: [
      [
        "첫 손패",
        "도전자로 성가신 방어 유닛을 끌어낼 1비용 사랑스러운 포로와 피해를 버티며 적 넥서스를 깎는 진홍회 신봉자를 우선 남기세요. 죽음의 손길은 적 유닛을 끊으면서 넥서스 피해도 주므로 약탈 조건을 채우거나 수비할 때 유용합니다.",
      ],
      [
        "운영 주의점",
        "강화된 공격력이 높은 아군을 수비에 써서 잃으면 2성 경로 개척의 결집 조건인 공격력 합계 15를 맞추기 어려워집니다. 방어는 저비용 유닛이나 체력이 남는 아군에게 맡기세요.",
      ],
    ],
    growth: [
      [
        "2성 경로 개척",
        "시작 마나가 1 늘고 매 라운드 처음 공격하는 아군의 총 공격력이 15 이상이면 결집합니다. 공격력이 높은 아군을 빠르게 전개해 한 라운드에 두 번씩 몰아치기 좋습니다.",
      ],
      [
        "3성 녹서스의 힘 II",
        "매 라운드 처음 내는 아군에게 주는 강화가 1성의 +2|+0에서 +4|+0과 압도로 크게 올라갑니다. 저비용 유닛도 초반부터 높은 공격력과 압도를 달고 나와 적 넥서스를 거침없이 깎습니다.",
      ],
    ],
    builds: [
      {
        title: "별벼림 건틀릿 / 사기 주사위",
        condition: "유물 슬롯 3개",
        priority: "consensus",
        additionalSources: [regional],
        slots: ["R0082", "R0115", "R0146"],
        tip: "녹서스의 실력자로 다리우스의 공격력을 8로 올려 거대 조건을 채우면 별벼림 건틀릿의 시작 마나 +1을 받습니다. 사기 주사위로 얻는 다시 받기 3회로 거대한 반향이나 트리파르의 힘을 먼저 노려 보세요.",
      },
      {
        adventures: ["zoe"],
        zoeEvidence: "guide",
        title: "속임수 덱 / 칠흑의 방패",
        condition: "유물 슬롯 3개",
        priority: "consensus",
        additionalSources: [regional, zoePost(682887), zoePost(677810)],
        slots: ["R0116", "R0114", "R0115"],
        zoeTip: "상점에서 공격력이 높은 저비용 유닛을 사서 다음 전투를 덱 30장으로 시작하면 속임수 덱으로 모든 아군이 +1|+1을 얻습니다. 다리우스를 기다리지 말고 지원 챔피언과 함께 포로가 변신하기 전에 공격하세요.",
        tip: "고난도 모험에서 지원 챔피언을 중심으로 싸울 때 좋습니다. 세 유물 모두 다리우스를 내지 않아도 효과가 적용되니 사기 주사위로 거대한 반향이나 트리파르의 힘을 찾으면서 상점에서 공격력이 높은 저비용 유닛을 사 모으세요. 덱이 30장이 되면 속임수 덱으로 모든 아군이 +1|+1을 얻고 칠흑의 방패가 소환한 아군에게 주문 방어막을 달아 줘 안정적으로 밀어붙일 수 있습니다.",
      },
      {
        title: "사기 주사위 / 별벼림 건틀릿 / 유령 가위",
        adventures: ["zoe"],
        zoeEvidence: "guideVideo",
        condition: "10성 조이",
        priority: "adventure",
        slots: ["R0115", "R0082", "R0092"],
        communitySources: [
          zoeSource(2, 5, 148),
          { title: "YouTube", url: "https://www.youtube.com/watch?v=ihEvCg8QNoU" },
          { title: relicGuide.title, url: relicGuide.url + "#build-zoe-and-poro-king-support-carry" },
        ],
        tip: "유령 가위로 다리우스의 공격력이 8이 되면 별벼림 건틀릿으로 시작 마나를 1 더 받습니다. 사기 주사위로 첫 능력을 다시 받아 거대한 반향을 노리세요. 다리우스를 낼 때까지 기다리지 말고 비용 3~4인 지원 챔피언으로 먼저 공격하세요.",
      },
      {
        title: "장전된 화약 / 천벌자리의 보물",
        condition: "유물 슬롯 3개",
        priority: "general",
        slots: ["R0065", "R0012", "R0066"],
        tip: "초반 저비용 유닛으로 적 넥서스에 피해를 준 뒤 장전된 화약과 천벌자리의 보물로 약탈 비용을 줄여 다리우스를 일찍 꺼내세요. 소환과 동시에 차원문 친구들이 비용이 줄어든 고비용 녹서스 유닛 둘을 생성해 줘 공격력 합계 15를 쉽게 넘깁니다.",
      },
      {
        title: "사기 주사위 / Z-드라이브 시제품 / Z-드라이브 시제품",
        adventures: ["zoe"],
        condition: "10성 조이 모험",
        priority: "adventure",
        slots: ["R0115", "R0008", "R0008"],
        communitySources: [zoeSource(3, 6, 151)],
        tip: "다시 받기 7회를 더 얻습니다. 거대한 반향을 찾았다면 매 라운드 공격력이 4 이상인 유닛부터 내세요. 3성 강화와 거대한 반향으로 공격력 8에 8을 더하면 혼자서도 결집할 수 있습니다.",
      },
    ],
    powers: [
      pickPower(
        "P0327",
        "3성에서 공격력이 4인 유닛을 라운드에 처음 내면 공격력이 8로 오르고 압도를 얻습니다. 여기에 거대한 반향의 +8|+8까지 받으면 공격력이 16이 되어 이 유닛 하나로 공격해도 2성 결집 조건을 채웁니다.",
        true,
      ),
      pickPower(
        "P0069",
        "1성(+2|+0)과 3성(+4|+0)의 첫 아군 강화 덕분에 공격력 5 이상을 쉽게 넘겨 매 라운드 최약인 적을 바로 정리할 수 있습니다. 수비 부담을 덜면서 공격 흐름을 그대로 이어 갑니다.",
        true,
      ),
      pickPower(
        "P0112",
        "라운드 시작마다 결집을 얻어 2성 경로 개척의 총 공격력 15 결집과 함께 적 넥서스를 쉴 틈 없이 몰아칠 수 있습니다.",
        true,
      ),
      pickPower(
        "P0074",
        "매 라운드 처음 내는 카드를 복사해 전장을 빠르게 채웁니다. 유닛을 먼저 내면 3성의 +4|+0과 압도 강화가 붙은 채로 둘씩 나와 초반부터 공격력 합계 15를 맞추기 좋습니다.",
        true,
      ),
      pickPower(
        "P0078",
        "체력이 낮은 녹서스 유닛들의 생존력을 매 라운드 끌어올려 공격력이 높은 아군을 잃지 않고 다음 공격까지 살려 두기 좋습니다.",
      ),
      pickPower(
        "P0107",
        "매 라운드 최강인 적을 동상에 걸리게 해 수비가 약한 다리우스 덱에서 공격력이 높은 아군을 지키고 방어 부담을 덜어 줍니다.",
      ),
      pickPower(
        "P0110",
        "매 라운드 최약인 아군의 공격력과 체력을 꾸준히 올려 2성 결집 조건과 방어 안정성을 함께 보강합니다.",
      ),
    ],
    powersNote:
      "공격력만 올리고 체력이 낮은 유닛이 쌓이면 광역 피해나 선제공격에 쉽게 정리돼 2성 결집 조건(총 공격력 15)이 끊깁니다. 유닛의 체력을 보강하거나 저지 같은 제어 능력을 함께 챙기세요.",
    powerRefs: [sources.riotPowers, regional, relicGuide],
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
