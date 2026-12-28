import { zoePost, zoeSource } from "@/content/adventures/zoe-source";
import { edition } from "../edition";
import powerGlossary from "@/content/glossary/powers.generated.json";
import type { PowerPick } from "../types";
import { sources } from "@/content/sources";
import wiki from "@/content/sources/wiki/udyr.json";
import relicGuide from "@/content/sources/runeterra-relics/udyr.json";
import regional from "@/content/sources/dcinside/652161.json";

const glossary = powerGlossary as Record<string, { name: string; effect: string; rarity: string }>;
const pickPower = (id: string, note: string, core = false): PowerPick => {
  const entry = glossary[id];
  return { id, name: entry?.name ?? id, effect: entry?.effect ?? "", rarity: entry?.rarity as PowerPick["rarity"], note, ...(core ? { core: true } : {}) };
};

export default edition(
  {
    revision: { version: "1.2.2", patch: "7.12", reviewedAt: "2026-12-28" },
    overview: {
      headline: "태세 전환을 쓸 대상을 먼저 정하세요",
      intro:
        "우디르의 타격으로 태세 전환을 확보하고 다음 교전에 필요한 능력치를 더하세요.",
      win: "태세 전환을 3장 이상 사용하면 우디르가 레벨 업합니다. 레벨 업 뒤에는 이 게임에서 사용한 태세 하나당 +1|+1을 얻어 교전력이 크게 올라갑니다.",
    },
    tactics: [
      [
        "첫 손패",
        "전조의 매로 덱 위 아군을 먼저 키우고 타고난 장인으로 초반 교전을 버티며 시간과 헌신을 챙기세요. 내면의 야수를 함께 남기면 즉발 강화와 태세 전환 1장까지 일찍 확보할 수 있습니다.",
      ],
      [
        "운영 주의점",
        "체력을 회복할 여유가 필요하면 재생 태세를 고르고 공격력이 충분하다면 압도 태세로 마무리 각을 잡으세요.",
      ],
    ],
    growth: [
      [
        "2성 몰입 상태",
        "시작 마나가 1 늘어나고 태세 전환이 몰입 주문으로 빨라져 상대가 반응하기 전에 강화할 수 있습니다. 공격 토큰을 얻을 때마다 태세 전환 1장도 자동으로 손에 들어와 우디르 레벨 업이 빨라집니다.",
      ],
      [
        "3성 태세 숙련도 II",
        "기존의 +1|+1 강화에 더해 라운드마다 처음으로 아군에게 태세 전환을 쓰면 그 아군이 최약인 적을 바로 타격합니다. 아군을 키우는 동시에 적 유닛까지 정리할 수 있어 전장 주도권을 잡기 쉽습니다.",
      ],
    ],
    builds: [
      {
        title: "비밀 기술 / 숨겨진 고서 / 칠흑의 방패",
        condition: "태세 전환 강화",
        priority: "consensus",
        adventures: ["zoe"],
        zoeEvidence: "guide",
        zoeTip: "우디르를 내기 전에 주문 마나를 먼저 쓰세요. 숨겨진 고서로 다시 채운 마나로 태세 전환을 쓰면 비밀 기술로 능력치가 두 배만큼 오릅니다.",
        slots: ["R0085", "R0113", "R0114"],
        communitySources: [
          zoePost(682887),
          zoeSource(1,
          6,
          800),
          regional,
          { title: relicGuide.title, url: relicGuide.url + "#build-consistent-stance-mastery" },
        ],
        tip: "우디르를 내면 칠흑의 방패가 주문 방어막을 부여합니다. 숨겨진 고서로 채운 주문 마나로 태세 전환을 쓰세요. 비밀 기술 덕분에 태세 전환으로 얻는 능력치가 두 배가 됩니다.",
      },
      {
        title: "비밀 기술 / 장전된 화약",
        condition: "유물 슬롯 3개",
        priority: "general",
        slots: ["R0085", "R0065", "R0104"],
        tip: "스웨인의 까마귀 군대로 게임 시작부터 적 넥서스에 피해를 입혀 장전된 화약의 약탈 비용 감소로 우디르를 일찍 내세요. 이후 비밀 기술이 적용된 태세 전환을 쓰면 능력치가 두 배씩 올라갑니다.",
      },
      {
        title: "별벼림 건틀릿 / 빛나는 구",
        condition: "유물 슬롯 3개",
        priority: "general",
        slots: ["R0082", "R0026", "R0085"],
        tip: "빛나는 구로 체력을 보강해 별벼림 건틀릿의 시작 마나 효과를 챙기고 튼튼한 아군을 먼저 전개하세요. 그 아군에게 비밀 기술로 두 배 강화되는 태세 전환을 몰아주면 전장을 쉽게 장악할 수 있습니다.",
      },
      {
        title: "그림자의 사도 / 비밀 기술 / 공허 태생 껍질",
        adventures: ["zoe"],
        zoeEvidence: "video",
        condition: "10성 조이 모험",
        priority: "adventure",
        slots: ["R0060", "R0085", "R0049"],
        communitySources: [zoeSource(2, 5, 798), { title: "YouTube", url: "https://www.youtube.com/watch?v=8oxSbiiteew" }],
        tip: "아군을 먼저 내서 우디르 비용을 낮추세요. 태세 전환으로 능력치를 올리면 비밀 기술로 두 배가 됩니다. 포로는 챔피언으로 변하기 전에 처치해야 키워드를 얻습니다.",
      },
    ],
    powers: [
      pickPower(
        "P0112",
        "공격 토큰을 얻을 때마다 태세 전환을 손에 생성하는 2성 효과와 맞물려 매 라운드 태세 전환과 공격 기회를 동시에 챙깁니다.",
        true,
      ),
      pickPower(
        "P0113",
        "태세 전환을 비롯한 모든 주문 비용이 1 줄어 우디르 레벨 업 속도와 한 턴 강화량이 크게 올라갑니다.",
        true,
      ),
      pickPower(
        "P0090",
        "재생·압도·강인함 등 태세 전환으로 부여하는 키워드가 그대로 추가 +1|+1 능력치로 이어집니다.",
      ),
      pickPower(
        "P0325",
        "라운드 시작마다 손에 든 태세 전환 비용이 계속 줄어 마나 여유 없이도 잦은 강화가 가능합니다.",
      ),
      pickPower(
        "P0107",
        "라운드마다 가장 강한 적을 동상에 걸리게 해 우디르와 아군이 태세 전환을 쌓는 초반 턴을 안정적으로 넘깁니다.",
      ),
      pickPower(
        "P0386",
        "태세 전환으로 아군을 지정할 때마다 보호막이 붙어 3성 효과의 적 타격까지 안전하게 주고받을 수 있습니다.",
      ),
    ],
    tooltipPowers: [
      { id: "P0485", ...powerGlossary.P0485 },
      { id: "P0874", ...powerGlossary.P0874 },
    ],
    powersNote:
      "생성 카드 비용을 늘리는 뜻밖의 탄생 같은 변형 규칙이나 아군을 동상에 걸리게 하는 불안감은 태세 전환 운영을 크게 방해합니다.",
    powerRefs: [sources.riotPowers],
  },
  {
    wiki,
    relicGuide,
    regional,
    cardSet: {
      title: "Data Dragon 카드",
      url: "https://dd.b.pvp.net/7_12_0/set5/ko_kr/data/set5-ko_kr.json",
    },
  },
);
