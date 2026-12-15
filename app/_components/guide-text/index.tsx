"use client";
import { Term } from "./term";
import { createGlossary } from "@/content/glossary";
const common = createGlossary();

export function GuideText({
  text,
  glossary = common,
}: {
  text: string;
  glossary?: ReturnType<typeof createGlossary>;
}) {
  const { terms, entries } = glossary;
  return (
    <>
      {text.split(terms).map((part, i) => {
        const entry = entries.get(part);
        return entry ? (
          <Term key={part + i} entry={entry} label={part} />
        ) : (
          part
        );
      })}
    </>
  );
}
