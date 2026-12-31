"use client";
import { useUi } from "@/app/_components/locale";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { GuideText as SharedText } from "@/app/_components/guide-text";
import { createGlossary } from "@/content/glossary";
import type { Guide, PowerPick, Profile, Sky } from "@/content/guides/types";

const Dictionary = createContext<
  | {
      glossary: ReturnType<typeof createGlossary>;
      powers: Sky["powers"];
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
  recommendedPowers,
  tooltipPowers,
}: Pick<Profile, "cards" | "aliases"> & {
  powers: Sky["powers"];
  tooltipPowers?: Guide["tooltipPowers"];
  recommendedPowers?: readonly PowerPick[];
  children: ReactNode;
}) {
  const { en } = useUi();
  const glossary = useMemo(
    () => createGlossary(cards, aliases, powers, en, recommendedPowers, tooltipPowers),
    [cards, aliases, powers, en, recommendedPowers, tooltipPowers],
  );
  const [selected, select] = useState(0);
  useEffect(() => {
    function showLinkedPower() {
      const hash = window.location.hash;
      const star = /^#star-power-(\d+)$/.exec(hash);
      if (star) {
        const index = Number(star[1]) - 1;
        if (!powers[index]) return;
        select(index);
        document.getElementById("constellation")?.scrollIntoView({ behavior: "instant" });
      } else if (hash.startsWith("#power-")) {
        const target = document.getElementById(hash.slice(1));
        const details = target?.closest("details");
        if (details) details.open = true;
        target?.focus({ preventScroll: true });
        target?.scrollIntoView({ behavior: "instant" });
      }
    }
    showLinkedPower();
    window.addEventListener("hashchange", showLinkedPower);
    return () => window.removeEventListener("hashchange", showLinkedPower);
  }, [powers]);
  const value = useMemo(
    () => ({ glossary, powers, selected, select }),
    [glossary, powers, selected],
  );
  return <Dictionary.Provider value={value}>{children}</Dictionary.Provider>;
}

// 별자리 패널이 본문 툴팁과 같은 선택 상태를 쓰도록 공유한다.
export function useSelectedStar() {
  const ctx = useContext(Dictionary);
  const local = useState(0);
  return ctx ? ([ctx.selected, ctx.select] as const) : local;
}

export function StarPowerLink({ star }: { star: number }) {
  const { t } = useUi();
  const ctx = useContext(Dictionary);
  const power = ctx?.powers[star - 1];
  if (!ctx || !power) return null;
  return (
    <a
      href="#constellation"
      onClick={() => {
        ctx.select(star - 1);
        requestAnimationFrame(() => {
          document
            .getElementById(`star-power-${star}`)
            ?.focus({ preventScroll: true });
        });
      }}
      className="inline-flex min-h-9 items-center font-semibold text-accent underline decoration-ornament underline-offset-4 hover:text-title"
    >
      {star}
      {t("star")} {power[1]}
      <span className="sr-only"> {t("showMap")}</span>
    </a>
  );
}

export function GuideText({
  text,
  preferKeywords,
  inConstellation,
  excludePower,
}: {
  text: string;
  preferKeywords?: boolean;
  inConstellation?: boolean;
  excludePower?: string;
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
      excludePower={inConstellation ? "*" : excludePower}
      onSelectPower={inConstellation ? undefined : jump}
    />
  );
}
