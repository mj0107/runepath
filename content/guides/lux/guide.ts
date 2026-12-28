import { zoePost, zoeSource } from "@/content/adventures/zoe-source";
import { edition } from "../edition";
import powerGlossary from "@/content/glossary/powers.generated.json";
import type { PowerPick } from "../types";
import { sources } from "@/content/sources";
import wiki from "@/content/sources/wiki/lux.json";
import relicGuide from "@/content/sources/runeterra-relics/lux.json";
import regional from "@/content/sources/dcinside/652160.json";

const glossary = powerGlossary as Record<string, { name: string; effect: string; rarity: string }>;
const pickPower = (id: string, note: string, core = false): PowerPick => {
  const entry = glossary[id];
  return { id, name: entry?.name ?? id, effect: entry?.effect ?? "", rarity: entry?.rarity as PowerPick["rarity"], note, ...(core ? { core: true } : {}) };
};

export default edition(
  {
    revision: { version: "1.2.4", patch: "7.12", reviewedAt: "2026-12-28" },
    overview: {
      headline: "주문 마나를 결집으로 바꾸세요",
      intro:
        "주문에 쓴 마나가 6에 가까워지면 먼저 공격해 결집할 여지를 남겨 두는 편이 좋습니다.",
      win: "럭스가 소환된 상태에서 주문에 6마나 이상 사용하면 레벨 업하며 손에 최후의 섬광 1장을 얻습니다. 이후에도 주문에 6마나를 쓸 때마다 최후의 섬광이 계속 생겨 적 전장과 넥서스를 밀어붙일 수 있습니다.",
    },
    tactics: [
      [
        "첫 손패",
        "초반 방어와 고비용 주문 수급을 맡을 마력척결단 관리 위원과 보호막을 씌워 주는 빛의 강철단 수호자를 챙기세요. 3비용 주문 계승은 첫 주문 마나 회복을 받으면서 불굴의 선봉대를 세우기 좋아 1라운드나 2라운드에 유용합니다.",
      ],
      [
        "운영 주의점",
        "첫 주문의 마나 회복을 알차게 쓰려면 비싼 주문을 내기 전에 유닛부터 전개하세요. 주문에 6마나를 쓰기 전에 미리 공격해 두어야 황금빛 방패의 결집 효과를 낭비하지 않습니다.",
      ],
    ],
    growth: [
      [
        "2성 한계 돌파",
        "시작 마나가 1 늘어 1라운드부터 빛의 강철단 수호자를 내거나 주문 마나를 빠르게 모을 수 있습니다. 주문에 6마나 이상 쓸 때마다 비용 0인 황금빛 방패가 생겨 반복 결집 운영이 본격적으로 가능해집니다.",
      ],
      [
        "3성 길 밝히기 II",
        "1성에서는 첫 주문 사용 시 주문 마나만 최대 3까지 회복하지만 3성에서는 카드 비용만큼 일반 마나를 그대로 돌려받습니다. 3비용 계승이나 6비용 주문을 사실상 무료로 쓰며 한 라운드에 유닛 전개와 결집을 함께 이어 갈 수 있습니다.",
      ],
    ],
    powers: [
      pickPower("P0444", "체력이 낮은 적에게 최후의 섬광을 쓰면 초과 피해가 적 넥서스로 넘어갑니다."),
      pickPower("P0114", "황금빛 방패와 최후의 섬광 같은 집중 주문을 두 번씩 사용해 결집과 적 정리를 한꺼번에 해내기 좋습니다.", true),
      pickPower("P0111", "매 라운드 주문 마나를 회복해 6마나 주문 사이클을 끊김 없이 이어 갈 수 있습니다.", true),
      pickPower("P0074", "매 턴 처음 사용하는 카드를 복사해 초반 전개와 주문 연계를 동시에 강화합니다."),
      pickPower("P0075", "매 라운드 마나 보석을 하나 얻어 6마나 주문과 황금빛 방패 결집 타이밍을 크게 앞당깁니다."),
      pickPower("P0494", "비용 6 이상 주문을 쓸 때마다 피해 10을 추가로 입혀 럭스의 주문 운영과 맞물립니다."),
      pickPower("P0067", "시작 마나를 늘려 럭스와 고비용 주문을 일찍 꺼낼 수 있습니다."),
      pickPower("P0113", "주문 비용이 줄어 한 라운드에 여러 주문을 이어 쓰기 편해집니다."),
    ],
    powersNote: "주문술사처럼 주문 비용을 줄이는 능력은 럭스의 레벨 업과 황금빛 방패가 ‘실제 소비 마나 6’ 기준이라 조건 달성이 늦어질 수 있습니다. 마나 회복과 보석 수급 능력을 먼저 고르는 편이 안정적입니다.",
    powerRefs: [sources.riotPowers],
    builds: [
      {
        title: "럭스의 찬란히 빛나는 지휘봉 / 화학공학 복제기",
        condition: "유물 슬롯 3개",
        priority: "consensus",
        additionalSources: [regional],
        slots: ["R0098", "R0048", "R0113"],
        tip: "럭스의 찬란히 빛나는 지휘봉으로 시작 마나를 보태고 숨겨진 고서로 주문 마나를 채우세요. 럭스를 소환한 라운드에 바로 6마나 주문과 황금빛 방패 결집을 이어 가기 좋습니다.",
      },
      {
        title: "화학공학 복제기 / 대천사의 지팡이",
        condition: "유물 슬롯 3개",
        priority: "accessible",
        slots: ["R0048", "R0013", "R0046"],
        tip: "마나 보석이 6개가 되면 화학공학 복제기로 주문을 두 번씩 사용해 결집을 연달아 발동하세요. 대천사의 지팡이와 신비로운 유성이 매 라운드 주문 마나와 주문을 공급해 주므로 살아남은 아군으로 계속 몰아칠 수 있습니다.",
      },
      {
        title: "럭스의 찬란히 빛나는 지휘봉 / 신비로운 유성 / 화학공학 복제기",
        adventures: ["zoe"],
        zoeEvidence: "guides",
        condition: "10성 조이",
        priority: "consensus",
        slots: ["R0098", "R0046", "R0048"],
        communitySources: [
          zoePost(682887),
          zoePost(681236),
          zoePost(677810),
          zoeSource(4, 6, 424, 430),
          regional,
          { title: relicGuide.title, url: relicGuide.url + "#build-zoe-challenger" },
        ],
        tip: "혜성 낙하로 피해를 막는 명소나 적 챔피언을 소멸시키세요. 마나 보석이 6개 이상이면 최후의 섬광도 두 번 발동하니 넥서스가 무적에서 풀릴 때까지 아껴 두세요.",
      },
      {
        title: "럭스의 찬란히 빛나는 지휘봉 / 메아리치는 영혼 / 킨코우 전통",
        condition: "2성 이상 / 유물 슬롯 3개",
        priority: "alternative",
        slots: ["R0098", "R0061", "R0186"],
        communitySources: [
          { title: "Reddit", url: "https://www.reddit.com/r/LegendsOfRuneterra/comments/1ypya1n/comment/19uiw8l87sl8g/" },
        ],
        tip: "럭스를 낸 뒤 황금빛 방패나 럭스의 프리즘 보호막으로 보호막이 없는 아군을 지켜 주세요. 그 아군에게 무작위 키워드 하나를 부여하고 마나를 1 회복합니다. 메아리치는 영혼으로 챔피언 주문을 자주 쓸 수 있지만 덱에 럭스가 7장 더 들어가 비싼 주문을 뽑기는 어려워집니다.",
      },
    ],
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
