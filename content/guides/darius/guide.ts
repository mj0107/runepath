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
    revision: { version: "1.1.0", patch: "7.12", reviewedAt: "2026-12-20" },
    overview: {
      headline: "첫 소환에 압도를 실으세요",
      intro:
        "매 라운드 첫 소환 강화를 공격력 높은 아군에게 몰아주고 총 공격력 15를 맞춰 추가 공격을 노립니다.",
      win: "다리우스가 전장에 있는 상태에서 적 넥서스 체력이 시작 체력의 절반 이하가 되면 레벨 업합니다. 레벨 업하면 능력치가 10/7 압도로 뛰어올라 경기를 마무리하기 쉬워집니다.",
    },
    tactics: [
      [
        "첫 손패",
        "도전자로 성가신 방어 유닛을 끌어낼 1비용 사랑스러운 포로와 체력이 버텨 주며 넥서스를 깎는 진홍회 신봉자를 우선 남기세요. 죽음의 손길은 적 유닛을 끊으면서 넥서스 피해도 주므로 약탈 조건을 채우거나 수비할 때 유용합니다.",
      ],
      [
        "운영 주의점",
        "강화된 고공격력 아군을 수비에 써서 잃으면 2성 경로 개척의 결집 조건인 공격력 합계 15를 맞추기 어려워집니다. 방어는 저비용 유닛이나 체력이 남는 아군에게 맡기세요.",
      ],
    ],
    growth: [
      [
        "2성 경로 개척",
        "시작 마나가 1 늘고 매 라운드 처음 공격하는 아군의 총 공격력이 15 이상이면 결집합니다. 공격력이 큰 아군을 빠르게 전개해 한 라운드에 두 번씩 몰아치기 좋습니다.",
      ],
      [
        "3성 녹서스의 힘 II",
        "매 라운드 첫 소환 강화가 1성의 +2|+0에서 +4|+0과 압도 부여로 크게 강해집니다. 저비용 유닛도 초반부터 높은 공격력과 압도를 달고 나와 적 넥서스를 거침없이 깎습니다.",
      ],
    ],
    builds: [
      {
        title: "별벼림 건틀릿 / 사기 주사위",
        condition: "유물 슬롯 3개",
        slots: ["R0082", "R0115", "R0146"],
        tip: "녹서스의 실력자로 다리우스의 공격력을 8로 만들면 거대 조건이 충족돼 별벼림 건틀릿의 시작 마나 +1을 받습니다. 늘어난 마나로 초반부터 공격할 유닛을 깔고 사기 주사위로 공격력 강화 능력을 찾아 보세요.",
      },
      {
        title: "장전된 화약 / 천벌자리의 보물",
        condition: "유물 슬롯 3개",
        slots: ["R0065", "R0012", "R0066"],
        tip: "초반 저비용 유닛으로 적 넥서스에 피해를 준 뒤 장전된 화약과 천벌자리의 보물의 약탈 비용 감소로 다리우스를 일찍 꺼내세요. 소환과 동시에 차원문 친구들이 고비용 녹서스 유닛 둘을 비용 감소 상태로 만들어 주어 공격력 합계 15를 쉽게 넘깁니다.",
      },
    ],
    powers: [
      pickPower(
        "P0069",
        "다리우스의 첫 소환 강화(+2|+0, 3성 +4|+0)로 공격력 5 이상을 쉽게 넘겨 매 라운드 최약인 적을 바로 정리할 수 있습니다. 수비 부담을 줄이면서 공격 템포를 그대로 이어 갑니다.",
        true,
      ),
      pickPower(
        "P0112",
        "라운드 시작마다 결집을 얻어 2성 경로 개척의 총 공격력 15 결집과 함께 적 넥서스를 쉴 틈 없이 몰아칠 수 있습니다.",
        true,
      ),
      pickPower(
        "P0074",
        "매 턴 처음 내는 유닛을 복사해 전장을 빠르게 채웁니다. 초반부터 공격력 합계 15를 맞추고 3성의 압도 타격을 두 배로 굴리기 좋습니다.",
        true,
      ),
      pickPower(
        "P0078",
        "체력이 낮은 녹서스 유닛들의 생존력을 매 라운드 끌어올려, 강화된 고공격력 아군을 잃지 않고 다음 공격까지 유지할 수 있습니다.",
      ),
      pickPower(
        "P0107",
        "매 라운드 최강인 적을 동상에 걸리게 해 수비가 약한 다리우스 덱에서 고공격력 아군을 지키고 방어 부담을 줄여 줍니다.",
      ),
      pickPower(
        "P0110",
        "저비용 아군의 공격력과 체력을 꾸준히 올려 2성 결집 조건과 방어 안정성을 함께 보강합니다.",
      ),
    ],
    powersNote:
      "공격력만 올리고 체력이 낮은 유닛이 쌓이면 광역 피해나 선제공격에 쉽게 정리돼 2성 결집 조건(총 공격력 15)이 끊깁니다. 유닛의 체력을 보강하거나 저지 같은 제어 능력을 함께 챙기세요.",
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
