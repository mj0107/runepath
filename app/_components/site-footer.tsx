"use client";
import { ArrowUpRight } from "lucide-react";
import { localPath } from "@/app/ui";

import { useUi } from "@/app/_components/locale";
import Link from "next/link";
import { currentPatch } from "../catalog";
import { Brand } from "./brand";

export function SiteFooter() {
  const { en, t } = useUi();
  return (
    <footer className="mt-auto bg-[#0a121dde] text-sm text-[#c4c6ca]">
      <div className="h-px bg-linear-to-r from-transparent via-[#9e8250] to-transparent" />
      <div className="catalog-width flex flex-col gap-4 py-6 desktop:flex-row desktop:items-center desktop:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="inline-flex text-xl">
              <Brand />
            </span>
            <span className="text-[0.8125rem] text-[#e0d4bd]">
              {t("tagline")}
            </span>
          </div>
          <p className="mt-2 max-w-prose leading-relaxed text-pretty break-keep">
            {t("guideMethod")}
          </p>
          <p className="mt-2 text-[0.8125rem] leading-relaxed text-pretty break-keep text-[#acb2bb]">
            {t("disclaimer")}
          </p>
        </div>
        <nav
          aria-label={t("resources")}
          className="flex shrink-0 flex-wrap items-center gap-x-5 text-[0.8125rem] font-medium text-[#e7c48a] [&_a]:py-2 [&_a]:underline-offset-4 [&_a]:transition-colors [&_a]:duration-150 [&_a]:hover:text-title [&_a]:hover:underline"
        >
          <Link href={localPath("/updates", en)}>{t("updates")}</Link>
          <a
            href={`https://playruneterra.com/en-us/news/game-updates/${currentPatch.replace(".", "-")}-patch-notes`}
            target="_blank"
            rel="noopener noreferrer"
          >
            {t("patch")} {currentPatch} <ArrowUpRight aria-hidden="true" size="1em" className="inline-block shrink-0 align-middle" />
            <span className="sr-only"> {t("newTab")}</span>
          </a>
          <a
            href="https://gall.dcinside.com/mgallery/board/view/?id=legendsofruneterra&no=652167"
            target="_blank"
            rel="noopener noreferrer"
          >
            {t("communityGuide")} <ArrowUpRight aria-hidden="true" size="1em" className="inline-block shrink-0 align-middle" />
            <span className="sr-only"> {t("newTab")}</span>
          </a>
        </nav>
      </div>
    </footer>
  );
}
