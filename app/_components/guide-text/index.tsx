"use client";
import { Term } from "./term";
import type { createGlossary } from "@/content/glossary";
import { useCommon } from "./keyword-icon";

export function GuideText({
  text,
  glossary,
  preferKeywords = false,
  excludePower,
  onSelectPower,
}: {
  text: string;
  glossary?: ReturnType<typeof createGlossary>;
  preferKeywords?: boolean;
  excludePower?: string;
  onSelectPower?: (index: number) => void;
}) {
  const common = useCommon();
  const { terms, entries, isIgnoredMatch } = glossary ?? common;
  const parts = text.split(terms);
  return (
    <>
      {parts.map((part, i) => {
        const keyword = preferKeywords ? common.entries.get(part) : undefined;
        const matched =
          keyword?.kind === "keyword" ? keyword : entries.get(part);
        const entry =
          (matched?.kind === "power" &&
            (excludePower === "*" || excludePower === matched.name)) ||
          (matched?.kind === "recommendedPower" &&
            excludePower === matched.name) ||
          (((!preferKeywords && matched?.kind === "keyword") ||
            matched?.kind === "recommendedPower" ||
            matched?.kind === "tooltipPower") &&
            isIgnoredMatch(parts, i))
            ? undefined
            : matched;
        return entry ? (
          <Term
            key={part + i}
            entry={entry}
            label={part}
            showIcon={preferKeywords}
            onSelectPower={onSelectPower}
          />
        ) : (
          part
        );
      })}
    </>
  );
}
