import { createTranslator } from "next-intl";
import ko from "@/messages/ko.json";
import en from "@/messages/en.json";
const translations = {
  ko: createTranslator({ locale: "ko", messages: ko }),
  en: createTranslator({ locale: "en", messages: en }),
};
export const ui = (english: boolean) =>
  english ? translations.en : translations.ko;
