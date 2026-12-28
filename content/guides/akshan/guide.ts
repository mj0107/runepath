import { zoePost, zoeSource } from "@/content/adventures/zoe-source";
import { edition } from "../edition";
import powerGlossary from "@/content/glossary/powers.generated.json";
import type { PowerPick } from "../types";
import wiki from "@/content/sources/wiki/akshan.json";
import relicGuide from "@/content/sources/runeterra-relics/akshan.json";
import regional from "@/content/sources/dcinside/680513.json";
import { sources } from "@/content/sources";

const pickPower = (
  id: string,
  note: string,
  core = false,
): PowerPick => {
  const entry = (powerGlossary as Record<string, { name: string; effect: string; rarity: string }>)[id];
  return {
    id,
    name: entry?.name ?? id,
    effect: entry?.effect ?? "",
    rarity: (entry?.rarity ?? "Common") as PowerPick["rarity"],
    note,
    ...(core && { core }),
  };
};

export const powers: readonly PowerPick[] = [
  pickPower(
    "P0113",
    "아군을 대상으로 지정하는 주문 비용이 줄어 한 라운드에 여러 장을 연달아 쓸 수 있습니다. 군주의 궁전과 군주의 보물 초읽기를 가장 안정적으로 앞당깁니다.",
    true,
  ),
  pickPower(
    "P0111",
    "매 라운드 주문 마나를 채워 주므로 아크샨을 전개하면서 면죄부 같은 아군 대상 주문을 바로 이어 쓰기 수월합니다.",
    true,
  ),
  pickPower(
    "P0223",
    "직전에 쓴 핵심 주문을 다음 라운드에 일회용으로 다시 쓰므로 드로우 운과 무관하게 초읽기를 꾸준히 진행할 수 있습니다.",
    true,
  ),
  pickPower(
    "P0112",
    "매 라운드 결집해 아크샨으로 더 자주 타격할 수 있습니다. 타격할 때마다 군주의 궁전과 군주의 보물 초읽기가 빠르게 줄어듭니다.",
  ),
  pickPower(
    "P0074",
    "매 턴 처음으로 사용하는 카드를 복사해 아군 대상 주문과 초읽기 진행 효율을 크게 끌어올립니다.",
  ),
  pickPower(
    "P0104",
    "매 라운드 저비용 일회용 주문을 확보해 주문 연계를 돕습니다. 다만 3성 이상에서는 명소 보상을 받을 때 손패가 넘치지 않도록 미리 써 두세요.",
  ),
];

export const powersNote =
  "3성 이상에서는 명소 초읽기 완료 효과가 두 번 발동합니다. 생성 카드를 늘리는 능력을 여러 개 겹쳐 고르면 손패가 꽉 차 보상 카드가 사라질 수 있으니 저비용 카드를 미리 소모하세요.";

const base = edition(
  {
    revision: { version: "1.1.5", patch: "7.12", reviewedAt: "2026-12-28" },
    overview: {
      headline: "타격과 아군 지정 주문을 같은 라운드에 쓰세요",
      intro:
        "아크샨으로 타격하고 아군을 대상으로 하는 주문을 함께 써서 명소 초읽기를 앞당깁니다.",
      win: "군주의 궁전 초읽기를 완료하면 아크샨이 레벨 업하고 군주의 보물 하나를 소환합니다. 이후 타격할 때마다 군주의 보물을 진행시켜 큰 보상을 얻습니다.",
    },
    tactics: [
      [
        "첫 손패",
        "1비용 보물 사냥꾼으로 전장을 채우며 깨어 있는 모래를 확보하고 아군을 지정해 초읽기를 줄여 주는 면죄부를 함께 남기세요. 3비용 도굴꾼 바바라는 아군 사망 시 횡재를 만들어 주므로 중반 자원 보충이 필요할 때 들고 가기 좋습니다.",
      ],
      [
        "운영 주의점",
        "3성 이상에서 명소 보상을 두 번 받을 때 손패가 꽉 차면 보상 카드가 사라집니다. 초읽기가 끝나기 전에 저비용 카드를 미리 써 두세요.",
      ],
    ],
    growth: [
      [
        "2성 감시자 업무",
        "시작 마나가 1 늘고 게임 시작과 동시에 전장에 군주의 궁전이 소환됩니다. 아크샨을 내자마자 초읽기를 줄여 레벨 업 시점이 크게 빨라집니다.",
      ],
      [
        "3성 악당 처단 II",
        "1성의 초읽기 진행 시 아군 +1|+0 효과에 더해 아군 명소의 초읽기 완료 효과가 두 번 발동합니다. 군주의 궁전과 군주의 보물 보상을 두 배로 챙깁니다.",
      ],
    ],
    builds: [
      {
        adventures: ["zoe"],
        zoeEvidence: "guide",
        zoeTip: "매 라운드 마공학 핵 업그레이드를 아크샨에게 써서 증강과 운명을 함께 발동하세요. 공격력이 10에 이르면 도전자로 포로 뒤에 숨은 적 챔피언을 끌어내세요.",
        title: "완성형 마공학 핵 / 별에게 선택받은 자",
        condition: "유물 슬롯 3개",
        priority: "consensus",
        additionalSources: [zoePost(682887), zoePost(681148), zoePost(677810), zoeSource(1, 6, 37)],
        slots: ["R0125", "R0058", "R0061"],
        tip: "완성형 마공학 핵이 매 라운드 만드는 마공학 핵 업그레이드로 아크샨의 운명과 증강을 함께 키우세요. 아군 지정 효과 덕분에 명소 초읽기도 빠르게 줄어듭니다.",
      },
      {
        title: "추적자의 검 / 크라운가드 유산",
        condition: "유물 슬롯 3개",
        priority: "accessible",
        slots: ["R0040", "R0001", "R0013"],
        tip: "추가 타격으로 초읽기를 끝내 레벨 업할 수 있다면 그 전에 공격 토큰부터 쓰세요. 레벨 업 시 크라운가드 유산으로 결집해 한 번 더 공격합니다.",
      },
      {
        title: "메아리치는 영혼 / 별에게 선택받은 자 / 화학공학 복제기",
        adventures: ["zoe"],
        condition: "10성 조이 모험",
        priority: "adventure",
        slots: ["R0061", "R0058", "R0048"],
        communitySources: [zoeSource(3, 6, 35)],
        tip: "아크샨을 대상으로 강화 주문을 쓰면 운명이 발동하고 명소 초읽기도 줄어듭니다. 마나 보석이 6개라면 타격 주문으로 포로를 정리하세요.",
      },
    ],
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

const guide = {
  ...base,
  references: {
    ...base.references,
    powers: [sources.riotPowers, regional, relicGuide],
  },
  powers,
  powersNote,
};

export default guide;
