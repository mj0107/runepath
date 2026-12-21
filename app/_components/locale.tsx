"use client";
import { createContext, useContext } from "react";
import { ui } from "../ui";
const English = createContext(false);
export function EnglishProvider({ children }: { children: React.ReactNode }) {
  return <English.Provider value={true}>{children}</English.Provider>;
}
export function useUi() {
  const en = useContext(English);
  return { en, t: ui(en) };
}
