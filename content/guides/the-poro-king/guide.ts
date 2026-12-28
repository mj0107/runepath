import { zoePost, zoeSource } from "@/content/adventures/zoe-source";
import { edition } from "../edition";
import powerGlossary from "@/content/glossary/powers.generated.json";
import type { PowerPick } from "../types";
import { sources } from "@/content/sources";
import wiki from "@/content/sources/wiki/the-poro-king.json";
import relicGuide from "@/content/sources/runeterra-relics/the-poro-king.json";
import regional from "@/content/sources/dcinside/680514.json";

const glossary = powerGlossary as Record<string, { name: string; effect: string; rarity: string }>;
const pickPower = (id: string, note: string, core = false): PowerPick => {
  const entry = glossary[id];
  return { id, name: entry?.name ?? id, effect: entry?.effect ?? "", rarity: entry?.rarity as PowerPick["rarity"], note, ...(core ? { core: true } : {}) };
};

export default edition(
  {
    revision: { version: "1.1.5", patch: "7.12", reviewedAt: "2026-12-28" },
    overview: {
      headline: "라운드가 끝날 때 키워드를 세세요",
      intro:
        "서로 다른 키워드가 붙은 포로를 남겨 다음 라운드 시작마다 아군 전체를 키우세요.",
      win: "서로 다른 신규 포로를 여섯 이상 소환하면 포로 왕이 레벨 업하며 무작위 특별 간식 1장을 얻습니다. 이후에는 매 라운드 첫 포로 소환마다 포로 간식 대신 특별 간식을 받아 아군을 더 강하게 키울 수 있습니다.",
    },
    tactics: [
      [
        "첫 손패",
        "외로운 포로와 포로 이야기로 비용 1 포로를 여러 종류 확보해 초반부터 키워드 수를 채우세요. 뾰로통한 포로는 포로 간식으로 무기 강화 3을 채우면 압도와 재생, 강인함을 한꺼번에 얻어 쉽게 쓰러지지 않는 핵심 유닛이 됩니다.",
      ],
      [
        "운영 주의점",
        "다른 아군에게 없는 유일한 키워드를 지닌 포로는 교환에 쓰지 마세요. 키워드가 4개 아래로 떨어지면 다음 라운드 시작에 받는 전체 강화를 놓칩니다.",
      ],
    ],
    growth: [
      [
        "2성 국왕 폐하를 위하여!",
        "시작 마나가 1 늘어나고 아군이 사망한 라운드가 끝날 때 최약인 아군이 +1|+1과 새 무작위 키워드를 얻습니다. 교환으로 포로가 쓰러져도 키워드 4개 조건을 유지하기가 훨씬 수월해집니다.",
      ],
      [
        "3성 협동의 힘 II",
        "아군이 키워드를 4개 이상 보유했을 때 라운드 시작마다 받는 강화가 1성의 +1|+1에서 +2|+2로 두 배가 됩니다. 포로를 조금만 펼쳐 두어도 몇 라운드 만에 전장이 크게 불어납니다.",
      ],
    ],
    builds: [
      {
        adventures: ["zoe"],
        zoeTip: "주문 방어막을 두른 1비용 포로를 먼저 깔아 키워드 넷을 채운 뒤 간식과 강화 주문으로 키우세요. 매 라운드 생기는 적 포로는 선제공격 아군 포로로 손실 없이 끊어 주세요.",
        title: "부흐루의 영혼 / 칠흑의 방패",
        condition: "6성 추천 / 유물 슬롯 3개",
        stage: { star: 6, reason: "포로 왕을 내지 않아도 포로를 쓸 때마다 특별 간식을 얻습니다. 부흐루의 영혼으로 작은 포로부터 강화하세요." },
        priority: "general",
        zoeEvidence: "guide",
        additionalSources: [
          { title: "Reddit", url: "https://www.reddit.com/r/LegendsOfRuneterra/comments/1t0rs10/" },
          zoeSource(2, 6, 754),
        ],
        slots: ["R0079", "R0114", "R0123"],
        tip: "부흐루의 영혼으로 비용 1 포로들에게 압도와 선제공격, 분노를 주면 첫 라운드부터 키워드 4개 조건을 채우기 쉽습니다. 칠흑의 방패의 주문 방어막으로 포로 왕을 지키면서 이글거리는 광휘로 강화된 주문으로 전장을 계속 키우세요.",
      },
      {
        title: "왕가의 간식 / 부흐루의 영혼",
        condition: "6성 이전 / 유물 슬롯 3개",
        stage: { star: 6, before: true, reason: "간식을 꾸준히 얻으려면 포로 왕이 전장에 있어야 합니다. 왕가의 간식으로 소환 비용을 줄이세요." },
        priority: "general",
        slots: ["R0151", "R0079", "R0048"],
        tip: "부흐루의 영혼을 받은 비용 1 포로를 먼저 펼쳐 왕가의 간식으로 포로 왕을 저렴하게 내세요. 마나 보석이 6개 이상 모이면 화학공학 복제기로 포로 간식을 두 번씩 써서 아군 전체를 빠르게 키울 수 있습니다.",
      },
      {
        title: "부흐루의 영혼 / 비밀 기술 / 칠흑의 방패",
        adventures: ["zoe"],
        zoeEvidence: "guides",
        condition: "10성 조이 모험",
        priority: "adventure",
        slots: ["R0079", "R0085", "R0114"],
        communitySources: [zoePost(682887), zoePost(677810), zoeSource(1, 6, 753)],
        tip: "비용 1인 포로를 내면 부흐루의 영혼과 칠흑의 방패로 키워드 넷을 갖춥니다. 강화 주문으로 공격력을 키운 뒤 선제공격으로 적 포로를 처치하세요.",
      },
    ],
    powers: [
      pickPower(
        "P0115",
        "아군을 소환할 때마다 키워드를 전장의 모든 아군과 나눠, 키워드 4개 조건과 전체 강화를 순식간에 완성합니다.",
        true,
      ),
      pickPower(
        "P0116",
        "소환하는 포로마다 무작위 키워드가 붙어 서로 다른 키워드 수를 빠르게 채우고 포로 왕의 레벨 업을 앞당깁니다.",
        true,
      ),
      pickPower(
        "P0109",
        "매 라운드 비용 1 포로를 자동으로 소환해 전장 유지력과 포로 왕의 레벨 업 속도를 동시에 끌어올립니다.",
        true,
      ),
      pickPower(
        "P0090",
        "다양한 키워드가 겹치는 포로 덱의 특성상 키워드당 +1|+1 효과가 아군 전체에 크게 적용됩니다.",
      ),
      pickPower(
        "P0114",
        "포로 간식이나 특별 간식을 한 번 더 써서 아군 전체의 능력치와 키워드를 두 배로 불릴 수 있습니다.",
      ),
      pickPower(
        "P0111",
        "매 라운드 주문 마나를 회복해 포로 간식과 포로 이야기를 부담 없이 사용할 수 있습니다.",
      ),
      pickPower(
        "P0113",
        "주문 비용을 줄여 간식과 전개 주문의 회전율을 높입니다.",
      ),
    ],
    powersNote:
      "서로 다른 키워드 4개 유지와 포로 소환 수, 간식 주문 회전율에 직결되는 능력을 우선 고르세요.",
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
