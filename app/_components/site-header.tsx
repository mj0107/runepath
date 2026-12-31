"use client";
import { localPath } from "@/app/ui";

import { useUi } from "@/app/_components/locale";
import { LanguageLink } from "./language-link";

import Link from "next/link";
import { Brand } from "./brand";

type Props = {
  active?: "champions" | "relics" | "adventures" | "beginner" | "updates";
  onReset?: () => void;
};

const activeClass =
  "selection-line inline-flex min-h-9 shrink-0 items-center rounded-[2px] border border-highlight bg-linear-to-b from-[#324c7e] to-[#182233] px-2.5 py-1.5 text-[0.8125rem] font-semibold text-accent shadow-[inset_0_1px_0_#fff1be38] min-[380px]:px-3 min-[380px]:text-sm";

const inactiveClass =
  "inline-flex min-h-9 shrink-0 items-center rounded-[2px] border border-[#b9995c88] bg-[#131e30aa] px-2.5 py-1.5 text-[0.8125rem] font-semibold text-parchment transition-[border-color,background-color,color] duration-150 ease-out hover:border-highlight hover:bg-[#1e2f4dcc] hover:text-title min-[380px]:px-3 min-[380px]:text-sm";

const brandClass =
  "inline-flex shrink-0 text-base transition-opacity duration-150 ease-out hover:opacity-85 min-[540px]:text-xl min-[700px]:text-2xl desktop:text-[1.875rem]";

export function SiteHeader({ active, onReset }: Props) {
  const { en, t } = useUi();
  return (
    <header className="sticky top-0 z-30 flex @max-[19rem]/adventure:static min-h-(--header-h) flex-none items-center border-b border-[#b9995c55] bg-[#0b1420e6] shadow-[0_6px_14px_#0003] backdrop-blur-sm">
      <div className="catalog-width flex flex-wrap items-center justify-between gap-x-2 gap-y-2 py-2.5 desktop:py-3">
        {active === "champions" && onReset ? (
          <button
            type="button"
            aria-label={t("resetHome")}
            onClick={onReset}
            className={brandClass}
          >
            <Brand />
          </button>
        ) : (
          <Link
            href={localPath("/", en)}
            aria-label={t("home")}
            className={brandClass}
          >
            <Brand />
          </Link>
        )}

        <nav
          aria-label={t("menu")}
          className="flex max-w-full shrink-0 flex-wrap items-center gap-1.5 max-[700px]:gap-1 max-[700px]:[&>*]:px-1.5 max-[540px]:w-full max-[540px]:justify-between max-[440px]:gap-0.5 max-[440px]:[&>*]:px-1 max-[440px]:[&>*]:text-xs"
        >
          {active === "champions" ? (
            <button
              type="button"
              aria-current="page"
              onClick={onReset}
              className={activeClass}
            >
              {t("champions")}
            </button>
          ) : (
            <Link href={localPath("/", en)} className={inactiveClass}>
              {t("champions")}
            </Link>
          )}
          {active === "relics" ? (
            <button
              type="button"
              aria-current="page"
              onClick={onReset}
              className={activeClass}
            >
              {t("directory")}
            </button>
          ) : (
            <Link href={localPath("/relics", en)} className={inactiveClass}>
              {t("directory")}
            </Link>
          )}
          {active === "adventures" && onReset ? (
            <a
              href="#world"
              onClick={onReset}
              aria-current="page"
              className={activeClass}
            >
              {en ? (
                <>
                  <span className="max-[360px]:hidden">Adventures</span>
                  <span className="hidden max-[360px]:inline">Map</span>
                </>
              ) : (
                "모험"
              )}
            </a>
          ) : (
            <Link
              href={localPath("/adventures", en)}
              aria-current={active === "adventures" ? "page" : undefined}
              className={active === "adventures" ? activeClass : inactiveClass}
            >
              {en ? (
                <>
                  <span className="max-[360px]:hidden">Adventures</span>
                  <span className="hidden max-[360px]:inline">Map</span>
                </>
              ) : (
                "모험"
              )}
            </Link>
          )}
          <Link
            href={localPath("/beginner", en)}
            aria-current={active === "beginner" ? "page" : undefined}
            className={active === "beginner" ? activeClass : inactiveClass}
          >
            <span className="max-[440px]:hidden">{t("beginner")}</span>
            <span className="hidden max-[440px]:inline">
              {en ? "Guide" : "뉴비"}
            </span>
          </Link>
          <Link
            href={localPath("/updates", en)}
            aria-label={t("updates")}
            title={t("updates")}
            aria-current={active === "updates" ? "page" : undefined}
            className={active === "updates" ? activeClass : inactiveClass}
          >
            <svg
              aria-hidden="true"
              className="size-4 sm:hidden"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinejoin="round"
              strokeLinecap="round"
            >
              <path d="M3 9v6h4l13 5V4L7 9H3ZM7 9v6m-3 0 2 6h4l-2-5" />
            </svg>
            <span className="hidden sm:inline">{t("updates")}</span>
          </Link>
          <LanguageLink />
        </nav>
      </div>
    </header>
  );
}
