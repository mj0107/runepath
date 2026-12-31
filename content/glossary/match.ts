import type { createGlossary, Entry } from "./index";

export type GuidePart = { label: string; entry?: Entry };

export function matchGuideText(
  text: string,
  glossary: ReturnType<typeof createGlossary>,
  keywords?: ReadonlyMap<string, Entry>,
  excludePower?: string,
): GuidePart[] {
  if (!text) return [];
  const { terms, entries, isIgnoredMatch } = glossary;
  const parts = text.split(terms);
  return parts.map((part, i) => {
    const keyword = keywords?.get(part);
    const matched =
      keyword?.kind === "keyword" ? keyword : entries.get(part);
    const entry =
      (matched?.kind === "power" &&
        (excludePower === "*" || excludePower === matched.name)) ||
      (matched?.kind === "recommendedPower" &&
        excludePower === matched.name) ||
      (((!keywords && matched?.kind === "keyword") ||
        matched?.kind === "recommendedPower" ||
        matched?.kind === "tooltipPower") &&
        isIgnoredMatch(parts, i))
        ? undefined
        : matched;
    return { label: part, entry };
  });
}
