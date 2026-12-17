"use client";
import { Term } from "./term";
import { createGlossary } from "@/content/glossary";
const common = createGlossary();

export function GuideText({
  text,
  glossary = common,
  preferKeywords = false,
}: {
  text: string;
  glossary?: ReturnType<typeof createGlossary>;
  preferKeywords?: boolean;
}) {
  const { terms, entries } = glossary;
  return (
    <>
      {text.split(terms).map((part, i) => {
        const keyword = preferKeywords ? common.entries.get(part) : undefined;
        const entry = keyword?.kind === "keyword" ? keyword : entries.get(part);
        return entry ? (
          <Term key={part + i} entry={entry} label={part} />
        ) : (
          part
        );
      })}
    </>
  );
}
