"use client";
import { matchGuideText, type GuidePart } from "@/content/glossary/match";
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
  const parts = matchGuideText(
    text,
    glossary ?? common,
    preferKeywords ? common.entries : undefined,
    excludePower,
  );
  return (
    <GuideParts
      parts={parts}
      showIcon={preferKeywords}
      onSelectPower={onSelectPower}
    />
  );
}

export function GuideParts({
  parts,
  showIcon,
  onSelectPower,
  guidePath,
}: {
  parts: GuidePart[];
  showIcon?: boolean;
  onSelectPower?: (index: number) => void;
  guidePath?: string;
}) {
  return (
    <>
      {parts.map(({ label, entry }, i) =>
        entry ? (
          <Term
            key={label + i}
            entry={entry}
            label={label}
            showIcon={showIcon}
            onSelectPower={onSelectPower}
            guidePath={guidePath}
          />
        ) : (
          label
        ),
      )}
    </>
  );
}
