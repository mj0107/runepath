"use client";
import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { GuideText as SharedText } from "@/app/_components/guide-text";
import { createGlossary } from "@/content/glossary";
import type { Profile, Sky } from "@/content/guides/types";

const Dictionary = createContext<
  | {
      glossary: ReturnType<typeof createGlossary>;
      selected: number;
      select: (index: number) => void;
    }
  | undefined
>(undefined);

export function GuideProvider({
  children,
  cards,
  aliases,
  powers,
}: Pick<Profile, "cards" | "aliases"> & {
  powers: Sky["powers"];
  children: ReactNode;
}) {
  const glossary = useMemo(
    () => createGlossary(cards, aliases, powers),
    [cards, aliases, powers],
  );
  const [selected, select] = useState(0);
  const value = useMemo(
    () => ({ glossary, selected, select }),
    [glossary, selected],
  );
  return <Dictionary.Provider value={value}>{children}</Dictionary.Provider>;
}

// 별자리 패널이 본문 툴팁과 같은 선택 상태를 쓰도록 공유한다.
export function useSelectedStar() {
  const ctx = useContext(Dictionary);
  const local = useState(0);
  return ctx ? ([ctx.selected, ctx.select] as const) : local;
}

export function GuideText({
  text,
  preferKeywords,
  inConstellation,
}: {
  text: string;
  preferKeywords?: boolean;
  inConstellation?: boolean;
}) {
  const ctx = useContext(Dictionary);
  const select = ctx?.select;
  const jump = useCallback(
    (index: number) => {
      select?.(index);
      document.getElementById("constellation")?.scrollIntoView();
    },
    [select],
  );
  return (
    <SharedText
      text={text}
      glossary={ctx?.glossary}
      preferKeywords={preferKeywords}
      excludePower={inConstellation ? "*" : undefined}
      onSelectPower={inConstellation ? undefined : jump}
    />
  );
}
