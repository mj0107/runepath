import { createTranslator } from "next-intl";
import ko from "@/messages/ko.json";
import en from "@/messages/en.json";
import { regionIcons } from "./catalog";
const translations = {
  ko: createTranslator({ locale: "ko", messages: ko }),
  en: createTranslator({ locale: "en", messages: en }),
};
export const ui = (english: boolean) =>
  english ? translations.en : translations.ko;
export function regionName(region: string) {
  const icon = regionIcons[region] ?? region;
  return icon === "PiltoverZaun"
    ? "Piltover & Zaun"
    : icon.replace(/([a-z])([A-Z])/g, "$1 $2");
}
export function localPath(path: string, en: boolean) {
  return en ? "/en" + path.replace(/^\/(?=\?|$)/, "") : path;
}
