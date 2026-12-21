"use client";

import { createContext, useContext, useMemo } from "react";
import { createTranslator } from "next-intl";
import type ko from "@/messages/ko.json";

function translate(locale: "ko" | "en", messages: typeof ko) {
  return { en: locale === "en", t: createTranslator({ locale, messages }) };
}

const Locale = createContext<ReturnType<typeof translate> | null>(null);

export function LocaleProvider({ locale, messages, children }: {
  locale: "ko" | "en";
  messages: typeof ko;
  children: React.ReactNode;
}) {
  const value = useMemo(() => translate(locale, messages), [locale, messages]);
  return <Locale.Provider value={value}>{children}</Locale.Provider>;
}

export function useUi() {
  const value = useContext(Locale);
  if (!value) throw new Error("Missing LocaleProvider");
  return value;
}
