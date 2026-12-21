"use client";
import { usePathname } from "next/navigation";
import { localPath } from "../ui";
import { useUi } from "./locale";

export function LanguageLink() {
  const path = usePathname() ?? "/";
  const { en } = useUi();
  const inEnglish = en || path === "/en" || path.startsWith("/en/");
  const href = inEnglish ? path.slice(3) || "/" : localPath(path, true);
  const language = inEnglish ? "ko" : "en";
  const syncLocation = (event: { currentTarget: HTMLAnchorElement }) => {
    event.currentTarget.href =
      href + window.location.search + window.location.hash;
  };

  return (
    <a
      className="inline-flex min-h-9 min-w-9 items-center justify-center rounded-[2px] border border-ornament bg-[#131e30aa] px-2.5 py-1.5 text-[0.8125rem] font-semibold text-accent transition-[border-color,background-color,color] duration-150 ease-out hover:border-highlight hover:bg-[#1e2f4dcc] hover:text-title min-[380px]:text-sm"
      href={href}
      onPointerEnter={syncLocation}
      onFocus={syncLocation}
      onClick={syncLocation}
      hrefLang={language}
      lang={language}
      aria-label={inEnglish ? "한국어" : "English"}
    >
      {inEnglish ? "한국어" : "EN"}
    </a>
  );
}
