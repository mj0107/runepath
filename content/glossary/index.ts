import englishCards from "./en/cards.json";
import englishKeywords from "./en/keywords.json";
import englishItems from "./en/items.json";
import englishRelics from "./en/relics.json";
import items from "./items.generated.json";
import generatedKeywords from "./keywords.generated.json";
import { relics, relicThumbnail } from "./relics";

export type Entry = { name: string; description: string } & (
  | { kind: "keyword"; src?: never }
  | { kind: "item" | "card"; src: string }
  | { kind: "relic"; id: string; src: string }
  | { kind: "power"; index: number; star: number; src: string }
  | { kind: "recommendedPower" | "tooltipPower"; id: string; src: string }
);
type Cards = Record<string, { id?: string; description: string }>;
type Power = readonly [id: string, name: string, effect: string];
type GuidePower = {
  readonly id: string;
  readonly name: string;
  readonly effect: string;
};

// Data Dragon 7_12_0 미수록 아이템 (pnpm sync:lor 덮어쓰기 방지, 공식 데이터 추가 시 items가 우선한다)
const manualItems: Record<string, { name: string; effect: string }> = {
  I0150: {
    name: "무시무시한 얼굴",
    effect: "사용: 적 덱에 이 유닛의 복사본 2장을 악몽 카드로 설치합니다.",
  },
  The_Sheriff_of_Piltover: {
    name: "필트오버의 보안관",
    effect:
      "소환 시 손에 필트오버의 보안관 1장을 생성합니다.\n생성 주문(비용 2 / 즉발 주문): 적 덱의 각 카드에 섬광탄 함정 하나를 설치합니다.",
  },
};

const englishManualItems: Record<string, { name: string; effect: string }> = {
  I0150: {
    name: "Horrific Visage",
    effect: "Play: Plant 2 copies of me as Nightmares in the enemy deck.",
  },
  The_Sheriff_of_Piltover: {
    name: "The Sheriff of Piltover",
    effect:
      "When I'm summoned, create a The Sheriff of Piltover in hand.\nCreated spell (2 cost / Burst): Plant a Flashbomb Trap on each card in the enemy deck.",
  },
};

// 유물이 생성해 여러 챔피언 가이드에서 공통으로 언급되는 카드
const commonCards: Cards = {
  "경고 사격": {
    id: "02BW020",
    description: "적 넥서스에 피해를 1 입힙니다.",
  },
  독버섯: {
    id: "01PZ022",
    description: "아군 넥서스에 피해를 1 입힙니다.",
  },
  "마공학 핵 업그레이드": {
    id: "03PZ003T11",
    description: "빅토르에게 무작위 키워드 하나를 부여합니다.",
  },
  "만능 카드": {
    id: "98BW003",
    description: "운명 카드 1장을 사용합니다.",
  },
  "붉은색 카드": {
    id: "02BW026T4",
    description: "모든 적 유닛과 적 넥서스에 피해를 1 입힙니다.",
  },
  "황금색 카드": {
    id: "02BW026T5",
    description: "최강인 적에게 피해를 2 입히고 기절시킵니다.",
  },
  "배가된 용기": {
    id: "01DE044",
    description:
      "전장에 있는 아군 하나를 완전히 회복시키고 공격력과 체력을 두 배로 만듭니다.",
  },
  빵야빵야: {
    description: "비용 2 / 즉발 주문\n유닛 하나에게 피해를 3 입힙니다.",
  },
  "상어 전차": {
    id: "01SI021",
    description:
      "최후의 숨결: 다음에 하루살이 아군이 공격하면 이 유닛을 공격 준비 상태로 부활시킵니다.",
  },
  "섬광탄 함정": {
    id: "05PZ008",
    description: "무작위 아군 하나에게 피해를 1 입힙니다.",
  },
  "신성한 은혜": {
    id: "98PZ013",
    description:
      "카드 2장을 상승시킨 후 카드 2장을 뽑습니다. 내 덱의 맨 위에 있는 카드 4장 중에 신성한 은혜 1장을 생성합니다.",
  },
  촉수: {
    id: "06BW006T3",
    description: "",
  },
  티버: {
    id: "06NX012T1",
    description:
      "사용: 적 하나를 기절시키고 기절했거나 피해를 입은 모든 적에게 피해를 2 입힙니다.",
  },
  "포탄 세례": {
    id: "02BW028T1",
    description:
      "유닛 하나에게 피해를 2 입힙니다. 유닛이 사망하거나 사라지면 대신 적 넥서스에 피해를 1 입힙니다.",
  },
  포획: {
    id: "03NX018",
    description:
      "적 하나를 기절시킵니다. 전장에 아군 다리우스가 있으면 결집합니다.",
  },
  "폭풍조각 첨탑": {
    id: "09FR014T1",
    description: "초읽기 : 안에 보관된 유닛과 똑같은 복사본 하나를 소환합니다.",
  },
  "혜성 낙하": {
    id: "03MT043",
    description: "유닛 또는 명소 하나를 소멸시킵니다.",
  },
};

const englishCommonCardData: Record<string, { name: string; effect: string }> =
  englishCards;
const englishCommonCards: Cards = {
  "Pow-Pow": { description: "2 cost / Burst\nDeal 3 to a unit." },
  "Pow-Pows": { description: "2 cost / Burst\nDeal 3 to a unit." },
};
for (const entry of Object.values(commonCards)) {
  const card = entry.id ? englishCommonCardData[entry.id] : undefined;
  if (entry.id && card) {
    englishCommonCards[card.name] = { id: entry.id, description: card.effect };
  }
}
for (const plural of [
  "Wild Card",
  "Poison Puffcap",
  "Flashbomb Trap",
  "Hex Core Upgrade",
  "Tentacle",
]) {
  if (englishCommonCards[plural]) {
    englishCommonCards[plural + "s"] = englishCommonCards[plural];
  }
}

export function createGlossary(
  cards: Cards = {},
  aliases: Record<string, string> = {},
  powers: readonly Power[] = [],
  english = false,
  recommendedPowers: readonly GuidePower[] = [],
  tooltipPowers: readonly GuidePower[] = [],
) {
  const entries = new Map<string, Entry>();
  // 추천 능력과 별자리 능력은 먼저 넣어 이름이 겹치는 키워드·아이템·유물·카드가 우선하도록 한다.
  for (const { id, name, effect } of tooltipPowers) {
    entries.set(name, {
      kind: "tooltipPower",
      id,
      name,
      description: effect,
      src: "/lor/powers/" + id + ".webp",
    });
  }
  for (const { id, name, effect } of recommendedPowers) {
    entries.set(name, {
      kind: "recommendedPower",
      id,
      name,
      description: effect,
      src: "/lor/powers/" + id + ".webp",
    });
  }
  for (const [index, [id, name, effect]] of powers.entries()) {
    entries.set(name, {
      kind: "power",
      index,
      star: index + 1,
      name,
      description: effect,
      src: "/lor/powers/" + id + ".webp",
    });
  }
  for (const [name, description] of Object.entries(
    english ? englishKeywords : generatedKeywords,
  )) {
    entries.set(name, { kind: "keyword", name, description });
  }
  for (const [id, { name, effect }] of Object.entries(
    english
      ? {
          ...englishManualItems,
          ...englishItems,
        }
      : {
          ...manualItems,
          ...items,
        },
  )) {
    entries.set(name, {
      kind: "item",
      name,
      description: effect,
      src: "/lor/items/" + id + ".webp",
    });
  }
  for (const [id, { name, effect }] of Object.entries(
    english ? englishRelics : relics,
  )) {
    entries.set(name, {
      kind: "relic",
      id,
      name,
      description: effect,
      src: relicThumbnail(id),
    });
  }
  for (const [name, { id, description }] of Object.entries({
    ...(english ? englishCommonCards : commonCards),
    ...cards,
  })) {
    entries.set(
      name,
      id
        ? {
            kind: "card",
            name,
            description,
            src: "/lor/cards/" + (english ? "en/" : "") + id + ".webp",
          }
        : { kind: "keyword", name, description },
    );
  }
  const commonAliases = english
    ? { "Raven Army": "Swain's Raven Army" }
    : {
        "까마귀 군대": "스웨인의 까마귀 군대",
        "레드 카드": "붉은색 카드",
        "골드 카드": "황금색 카드",
      };
  for (const [alias, name] of Object.entries({ ...commonAliases, ...aliases })) {
    const entry = entries.get(name);
    if (!entry) throw new Error("알 수 없는 용어 " + name);
    entries.set(alias, entry);
  }
  if (english) {
    for (const [key, entry] of [...entries]) {
      if (key.includes("'")) entries.set(key.replaceAll("'", "’"), entry);
    }
  }
  // 긴 이름부터 찾아 '넥서스 타격' 안의 '타격'이 따로 분리되지 않게 한다.
  // 키워드와 겹치는 고유명사/복합어는 먼저 소비해 일반 텍스트로 남긴다.
  const ignoredTerms = english
    ? ["Mana Gem", "Mana Gems", "Spirit Blossom"]
    : [
        "마나 보석",
        "영혼의 꽃",
        "용의 은혜",
        "/ 재생",
        "재생 +",
        "재생한",
        "룬을 장착",
        "오른쪽",
        "상승량",
        "예언자",
        "신성한",
        "약탈자",
        "거대괴수",
        "자연의 마법",
      ];
  const terms = new RegExp(
    "(?<![가-힣a-zA-Z0-9])(" +
      [...entries.keys(), ...ignoredTerms]
        .sort((a, b) => b.length - a.length)
        .map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
        .join("|") +
      (english ? ")(?![a-zA-Z0-9])" : ")"),
    "g",
  );

  const isIgnoredMatch = (parts: readonly string[], index: number) => {
    const part = parts[index];
    if (part === "장착") {
      const prev = parts[index - 1] ?? "";
      return (
        /유물[을를]?\s*(?:이미\s*|두\s*개\s*|하나(?:를)?\s*)?$/.test(prev) ||
        (entries.get(parts[index - 2])?.kind === "relic" &&
          /^[을를]?\s*(?:두\s*개\s*|하나(?:를)?\s*|이미\s*)?$/.test(prev))
      );
    }
    if (part === "복제") {
      const prev = parts[index - 1] ?? "";
      const next = parts[index + 1] ?? "";
      return (
        /하루살이\s*$/.test(prev) ||
        /^(?:본|해|하|되|된|될|기|\s+(?:공격|주문))/.test(next)
      );
    }
    if (part === "Equip") {
      const next = parts[index + 1] ?? "";
      return /^\s+(?:a\s+rune|(?:two\s+)?(?:[a-z-]+\s+){0,2}relics?)\b/i.test(
        next,
      );
    }
    return false;
  };

  return { terms, entries, isIgnoredMatch };
}
