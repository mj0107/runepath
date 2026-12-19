"use client";
import { Term } from "./term";
import type { createGlossary } from "@/content/glossary";
import { common } from "./keyword-icon";

export function GuideText({
  text,
  glossary = common,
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
  const { terms, entries } = glossary;
  return (
    <>
      {text.split(terms).map((part, i) => {
        const keyword = preferKeywords ? common.entries.get(part) : undefined;
        const matched =
          keyword?.kind === "keyword" ? keyword : entries.get(part);
        const entry =
          matched?.kind === "power" &&
          (excludePower === "*" || excludePower === matched.name)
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
