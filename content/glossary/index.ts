import keywords from "./keywords.json";
import items from "./items.generated.json";
import generatedKeywords from "./keywords.generated.json";
import { relics } from "./relics";

export type Entry = { name: string; description: string } & (
  | { kind: "keyword"; src?: never }
  | { kind: "item" | "relic" | "card"; src: string }
);
type Cards = Record<string, { id: string; description: string }>;

export function createGlossary(
  cards: Cards = {},
  aliases: Record<string, string> = {},
) {
  const entries = new Map<string, Entry>();
  for (const [name, description] of Object.entries({
    ...generatedKeywords,
    ...keywords,
  })) {
    entries.set(name, { kind: "keyword", name, description });
  }
  for (const [id, { name, effect }] of Object.entries(items)) {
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
      name,
      description: effect,
      src: "/lor/relics/" + id + ".png",
    });
  }
  for (const [name, { id, description }] of Object.entries(cards)) {
    entries.set(name, {
      kind: "card",
      name,
      description,
      src: "/lor/cards/" + id + ".png",
    });
  }
  for (const [alias, name] of Object.entries(aliases)) {
    const entry = entries.get(name);
    if (!entry) throw new Error("알 수 없는 용어 " + name);
    entries.set(alias, entry);
  }
  // 긴 이름부터 찾아 '넥서스 타격' 안의 '타격'이 따로 분리되지 않게 한다.
  const terms = new RegExp(
    "(?<![가-힣a-zA-Z0-9])(" +
      [...entries.keys()]
        .sort((a, b) => b.length - a.length)
        .map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
        .join("|") +
      ")",
    "g",
  );

  return { terms, entries };
}
