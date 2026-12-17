"use client";
import { createContext, useContext, useMemo, type ReactNode } from "react";
import { GuideText as SharedText } from "@/app/_components/guide-text";
import { createGlossary } from "@/content/glossary";
import type { Profile } from "@/content/guides/types";

const Dictionary = createContext<ReturnType<typeof createGlossary> | undefined>(
  undefined,
);
export function GuideProvider({
  children,
  cards,
  aliases,
}: Pick<Profile, "cards" | "aliases"> & { children: ReactNode }) {
  const dictionary = useMemo(
    () => createGlossary(cards, aliases),
    [cards, aliases],
  );
  return (
    <Dictionary.Provider value={dictionary}>{children}</Dictionary.Provider>
  );
}
export function GuideText({
  text,
  preferKeywords,
}: {
  text: string;
  preferKeywords?: boolean;
}) {
  const glossary = useContext(Dictionary);
  return (
    <SharedText
      text={text}
      glossary={glossary}
      preferKeywords={preferKeywords}
    />
  );
}
