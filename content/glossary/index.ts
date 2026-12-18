import items from "./items.generated.json";
import generatedKeywords from "./keywords.generated.json";
import { relics } from "./relics";

export type Entry = { name: string; description: string } & (
  | { kind: "keyword"; src?: never }
  | { kind: "item" | "card"; src: string }
  | { kind: "relic"; id: string; src: string }
);
type Cards = Record<string, { id?: string; description: string }>;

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

export function createGlossary(
  cards: Cards = {},
  aliases: Record<string, string> = {},
) {
  const entries = new Map<string, Entry>();
  for (const [name, description] of Object.entries(generatedKeywords)) {
    entries.set(name, { kind: "keyword", name, description });
  }
  for (const [id, { name, effect }] of Object.entries({
    ...manualItems,
    ...items,
  })) {
    entries.set(name, {
      kind: "item",
      name,
      description: effect,
      src: "/lor/items/" + id + ".png",
    });
  }
  for (const [id, { name, effect }] of Object.entries(relics)) {
    entries.set(name, {
      kind: "relic",
      id,
      name,
      description: effect,
      src: "/lor/relics/" + id + ".png",
    });
  }
  for (const [name, { id, description }] of Object.entries(cards)) {
    entries.set(
      name,
      id
        ? {
            kind: "card",
            name,
            description,
            src: "/lor/cards/" + id + ".webp",
          }
        : { kind: "keyword", name, description },
    );
  }
  for (const [alias, name] of Object.entries(aliases)) {
    const entry = entries.get(name);
    if (!entry) throw new Error("알 수 없는 용어 " + name);
    entries.set(alias, entry);
  }
  // 긴 이름부터 찾아 '넥서스 타격' 안의 '타격'이 따로 분리되지 않게 한다.
  // 키워드와 겹치는 고유명사/복합어는 먼저 소비해 일반 텍스트로 남긴다.
  const ignoredTerms = [
    "영혼의 꽃",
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
  ];
  const terms = new RegExp(
    "(?<![가-힣a-zA-Z0-9])(" +
      [...entries.keys(), ...ignoredTerms]
        .sort((a, b) => b.length - a.length)
        .map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
        .join("|") +
      ")",
    "g",
  );

  return { terms, entries };
}
