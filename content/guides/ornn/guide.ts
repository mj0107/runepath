import { zoeSource } from "@/content/adventures/zoe-source";
import { edition } from "../edition";
import powerGlossary from "@/content/glossary/powers.generated.json";
import type { PowerPick } from "../types";
import { sources } from "@/content/sources";
import wiki from "@/content/sources/wiki/ornn.json";
import relicGuide from "@/content/sources/runeterra-relics/ornn.json";
import regional from "@/content/sources/dcinside/652161.json";

const glossary = powerGlossary as Record<string, { name: string; effect: string; rarity: string }>;
const pickPower = (id: string, note: string, core = false): PowerPick => {
  const entry = glossary[id];
  return { id, name: entry?.name ?? id, effect: entry?.effect ?? "", rarity: entry?.rarity as PowerPick["rarity"], note, ...(core ? { core: true } : {}) };
};

export default edition(
  {
    revision: { version: "1.1.3", patch: "7.12", reviewedAt: "2026-12-27" },
    overview: {
      headline: "장비를 든 아군 하나를 매 라운드 단련하세요",
      intro:
        "장비를 장착한 아군에게 시간과 헌신을 몰아줘 크게 키운 뒤 오른으로 가장 강한 장비를 복사해 끝내는 챔피언입니다.",
      win: "아군 하나가 한 번의 타격으로 피해를 8 이상 입히면 오른이 레벨 업합니다. 이후 오른이 공격할 때마다 두 번 단련하고 자신과 능력치가 같은 숫양의 정령을 공격 준비 상태로 함께 소환합니다.",
    },
    tactics: [
      [
        "첫 손패",
        "아군에게 처음 장비를 씌울 때 단련을 보태는 1비용 수습 무기 제작자와 손에 시간과 헌신을 가져오는 2비용 타고난 장인을 우선 남기세요. 초반에 장비 착용자를 세워 둬야 매 라운드 무료 시간과 헌신을 낭비하지 않습니다.",
      ],
      [
        "운영 주의점",
        "장비를 낀 아군이 쓰러지면 장비는 손으로 돌아오지만 다시 장착할 마나가 추가로 듭니다. 초반에는 장비를 든 아군이 무리한 교환으로 끊기지 않게 지켜 주는 편이 좋습니다.",
      ],
    ],
    growth: [
      [
        "2성 내 작품이다",
        "시작 마나가 1 늘어 1라운드부터 타고난 장인을 꺼내거나 수습 무기 제작자와 장비를 함께 준비할 수 있습니다. 비용 4 이상 아군이나 장비를 처음 낼 때 비용이 2 줄어든 장비를 시현해 줘 중반 장비 수급이 훨씬 수월해집니다.",
      ],
      [
        "3성 달콤한 고독 II",
        "1성의 매 라운드 비용 0 시간과 헌신 생성에 더해 라운드마다 첫 단련이 한 번 더 발동합니다. 무료 시간과 헌신 한 장으로 장비가 +2|+2씩 자라 8피해 레벨 업 조건을 훨씬 빠르게 채울 수 있습니다.",
      ],
    ],
    builds: [
      {
        title: "정지 명령 / 유령 가위",
        condition: "유물 슬롯 3개",
        priority: "general",
        slots: ["R0108", "R0092", "R0085"],
        tip: "비밀 기술로 시간과 헌신의 단련 능력치 상승량을 두 배로 키워 오른의 공격력을 빠르게 10 이상으로 올리세요. 정지 명령으로 가장 강한 적을 자유 공격하고 본 공격에서는 오른 오른쪽에 큰 추종자를 두어 유령 가위 복사본까지 함께 밀어 넣으면 됩니다.",
      },
      {
        title: "별벼림 건틀릿 / 죽음의 항거",
        condition: "유물 슬롯 3개",
        priority: "general",
        slots: ["R0082", "R0059", "R0092"],
        tip: "별벼림 건틀릿의 시작 마나로 초반 장비 전개를 앞당기고 죽음의 항거로 오른이 공격 중 쓰러지지 않게 지키세요. 오른이 공격할 때 숫양의 정령과 유령 가위 복사본이 모두 나올 수 있도록 전장 빈칸을 여유 있게 남겨 두세요.",
      },
      {
        title: "비밀 기술 / 사기 주사위 / 내면의 야수",
        adventures: ["zoe"],
        condition: "10성 조이 모험",
        priority: "adventure",
        slots: ["R0085", "R0115", "R0080"],
        communitySources: [zoeSource(1, 3, 553)],
        tip: "이 기록의 지원 챔피언은 카타리나입니다. 장비를 단 아군에게 시간과 헌신을 집중하고, 카타리나의 결집으로 강화한 아군이 한 번 더 공격하게 하세요.",
      },
    ],
    powers: [
      pickPower(
        "P0075",
        "매 라운드 마나 보석을 하나 더 얻어 7비용 오른의 등판과 장비 단련을 훨씬 앞당깁니다.",
        true,
      ),
      pickPower(
        "P0074",
        "매 턴 처음으로 사용하는 장비나 오른, 시간과 헌신을 복사해 필드 장악력과 단련 속도를 두 배로 끌어올립니다.",
        true,
      ),
      pickPower(
        "P0067",
        "게임 시작부터 마나 보석을 하나 더 확보해 1라운드부터 수습 무기 제작자·타고난 장인과 장비를 함께 전개하기 좋습니다.",
        true,
      ),
      pickPower(
        "P0118",
        "단일 대상 주문인 시간과 헌신이 최약 아군에게도 함께 적용돼 초반 전장을 고르게 키울 수 있습니다.",
      ),
      pickPower(
        "P0389",
        "장비를 장착한 아군에게 +2|+2를 더해 초반 교환력을 높이고 오른의 8피해 레벨 업 조건을 쉽게 채웁니다.",
      ),
      pickPower(
        "P0111",
        "매 라운드 주문 마나를 회복해 장비 장착과 단련 주문을 매 턴 부담 없이 이어 갈 수 있습니다.",
      ),
    ],
    powersNote:
      "오른은 공격 시 숫양의 정령을 소환하고 유령 가위 복사본까지 전장에 올리므로, 라운드 시작마다 유닛을 자동으로 소환해 전장 칸을 채우는 능력을 쓸 때는 빈칸이 부족해지지 않도록 주의하세요.",
    powerRefs: [sources.riotPowers],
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
