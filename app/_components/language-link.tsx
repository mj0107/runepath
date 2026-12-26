"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { localPath } from "../ui";
import { useUi } from "./locale";

const SCROLL_KEY = "runepath:lang-scroll";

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
  const handleClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    syncLocation(event);
    try {
      sessionStorage.setItem(
        SCROLL_KEY,
        JSON.stringify({ path: href, y: window.scrollY }),
      );
    } catch {
      // sessionStorage가 차단된 환경에서는 기본 동작으로 둔다.
    }
  };

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(SCROLL_KEY);
      if (!raw) return;
      sessionStorage.removeItem(SCROLL_KEY);
      const saved = JSON.parse(raw) as { path?: string; y?: number };
      if (
        saved.path === path &&
        typeof saved.y === "number" &&
        !window.location.hash
      ) {
        window.scrollTo(0, saved.y);
      }
    } catch {
      // 저장된 값이 손상되었거나 접근할 수 없으면 무시한다.
    }
  }, [path]);

  return (
    <a
      className="inline-flex min-h-9 min-w-9 items-center justify-center rounded-[2px] border border-ornament bg-[#131e30aa] px-2.5 py-1.5 text-[0.8125rem] font-semibold text-accent transition-[border-color,background-color,color] duration-150 ease-out hover:border-highlight hover:bg-[#1e2f4dcc] hover:text-title min-[380px]:text-sm"
      href={href}
      onPointerEnter={syncLocation}
      onFocus={syncLocation}
      onClick={handleClick}
      hrefLang={language}
      lang={language}
      aria-label={inEnglish ? "한국어" : "EN (English)"}
    >
      {inEnglish ? "한국어" : "EN"}
    </a>
  );
}
