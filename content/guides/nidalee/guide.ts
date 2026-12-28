import { zoePost, zoeSource } from "@/content/adventures/zoe-source";
import { edition } from "../edition";
import wiki from "@/content/sources/wiki/nidalee.json";
import relicGuide from "@/content/sources/runeterra-relics/nidalee.json";
import regional from "@/content/sources/dcinside/680513.json";
import powerGlossary from "@/content/glossary/powers.generated.json";
import type { PowerPick } from "../types";
import { sources } from "@/content/sources";

const glossary = powerGlossary as Record<string, { name: string; effect: string; rarity: string }>;
const pickPower = (id: string, note: string, core = false): PowerPick => {
  const entry = glossary[id];
  return { id, name: entry?.name ?? id, effect: entry?.effect ?? "", rarity: entry?.rarity as PowerPick["rarity"], note, ...(core ? { core: true } : {}) };
};

export default edition(
  {
    revision: { version: "1.1.3", patch: "7.12", reviewedAt: "2026-12-28" },
    overview: {
      headline: "매복 비용까지 남겨 두세요",
      intro:
        "아군을 수풀로 숨겨 낸 뒤 상대가 방어를 정하면 변신해 능력치와 여파를 쌓는 챔피언입니다.",
      win: "니달리가 소환된 상태에서 다른 아군 넷을 소환하거나 변신시키면 무리어미 니달리로 레벨 업합니다. 압도와 선제공격으로 넥서스를 타격하면 다시 니달리로 돌아오며 손에 창 투척 1장을 얻어 반복 변신까지 이어 갈 수 있습니다.",
    },
    tactics: [
      [
        "첫 손패",
        "첫 아군 변신에 맞춰 3/3으로 자라는 가시멧돼지와 매복 0으로 바로 변신할 수 있는 전지형 돌격대원을 우선 남기세요. 3비용 집중 주문 사막 결투는 적의 공격력을 2 깎고 교전해 까다로운 유닛을 끊을 때 유용합니다.",
      ],
      [
        "운영 주의점",
        "변신시킬 마나가 없으면 수풀 상태의 아군이 약한 능력치로 쉽게 끊깁니다. 매복 유닛을 낼 때는 변신에 쓸 마나나 주문 마나를 함께 계산해 두세요.",
      ],
    ],
    growth: [
      [
        "2성 가장 위험한 사냥감",
        "시작 마나가 1 늘어 1라운드부터 수풀로 니달리를 깔거나 가시멧돼지와 매복 유닛을 함께 꺼낼 수 있습니다. 공격 토큰을 얻을 때마다 손에 영리한 위장이 생겨 아군을 원하는 시점에 변신시키기도 쉬워집니다.",
      ],
      [
        "3성 적자생존 II",
        "1성의 변신 시 +1|+1과 여파 부여에 더해 라운드 첫 변신마다 똑같은 하루살이 복사본이 함께 소환됩니다. 니달리를 변신시키는 순간부터 아군 수가 늘어나 레벨 업 조건과 공격 화력을 한 번에 챙길 수 있습니다.",
      ],
    ],
    builds: [
      {
        title: "형태변환기 / 유령 가위",
        condition: "유물 슬롯 3개",
        priority: "general",
        slots: ["R0081", "R0092", "R0015"],
        tip: "사라진 양피지로 매복과 변신에 쓸 주문 마나를 확보한 뒤 니달리 오른쪽에 추종자를 두고 공격하세요. 형태변환기의 변신과 유령 가위의 하루살이 복제가 함께 터져 3성 복사본과 여파 화력이 크게 불어납니다.",
      },
      {
        title: "폭풍의 검 / 사라진 양피지",
        condition: "유물 슬롯 3개",
        priority: "consensus",
        additionalSources: [regional],
        slots: ["R0031", "R0015", "R0001"],
        tip: "사라진 양피지로 변신 마나를 넉넉히 확보하고 공격 토큰을 먼저 쓴 뒤 레벨 업하세요. 적 전체가 폭풍의 검으로 기절한 상태에서 크라운가드 유산의 결집까지 바로 이어져 일방적으로 마무리할 수 있습니다.",
      },
      {
        title: "폭풍의 검 / 크라운가드 유산 / Z-드라이브 시제품",
        adventures: ["zoe"],
        condition: "10성 조이 모험",
        priority: "adventure",
        slots: ["R0031", "R0001", "R0008"],
        communitySources: [zoeSource(1, 3, 530)],
        tip: "첫 공격으로 공격 토큰을 쓴 뒤 니달리를 레벨 업하세요. 폭풍의 검으로 포로가 모두 기절하면 크라운가드 유산의 결집으로 한 번 더 공격하세요.",
      },
      {
        title: "숨겨진 고서 / 칠흑의 방패 / 공허 태생 껍질",
        adventures: ["zoe"],
        zoeEvidence: "guide",
        condition: "10성 조이 모험",
        priority: "adventure",
        slots: ["R0113", "R0114", "R0049"],
        communitySources: [zoePost(681148)],
        tip: "니달리가 레벨 업할 때 숨겨진 고서로 주문 마나가 차니 그 전에 매복 주문을 쓰세요. 니달리가 전장에 있을 때 포로가 변신하기 전에 처치해 키워드를 얻으세요.",
      },
    ],
    powers: [
      pickPower("P0074", "매 턴 처음 쓰는 카드를 복사해 수풀 소환·변신·주문을 한 번에 두 배로 굴릴 수 있습니다.", true),
      pickPower("P0111", "라운드마다 주문 마나를 회복해 매복과 영리한 위장에 쓸 마나가 부족하지 않습니다.", true),
      pickPower("P0062", "니달리를 낼 때 하루살이 복사본이 함께 소환돼 레벨 업 조건과 공격 화력을 빠르게 채웁니다."),
      pickPower("P0090", "아군이 키워드마다 +1|+1을 얻어 여파·압도·선제공격과 함께 화력이 크게 불어납니다."),
      pickPower("P0041", "모든 카드 비용이 2 감소해 수풀 소환과 변신을 같은 라운드에 몰아치기 편합니다."),
    ],
    powersNote: "아군이 하루살이로 변하거나 무작위 유닛으로 강제 변신하는 능력은 니달리의 레벨 업 흐름과 수풀 운영을 꼬이게 하므로 피하세요.",
    powerRefs: [sources.riotPowers],
  },
  {
    wiki,
    relicGuide,
    regional,
    cardSet: {
      title: "Data Dragon 카드",
      url: "https://dd.b.pvp.net/7_12_0/set7b/ko_kr/data/set7b-ko_kr.json",
    },
  },
);
