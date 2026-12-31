"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useState } from "react";
import { GuideText } from "@/app/_components/guide-text";
import { useUi } from "@/app/_components/locale";
import {
  championThumbnail,
  regionLogo,
  roster,
} from "@/app/catalog";
import { championNames } from "@/app/en/i18n";
import { publishedGuides } from "@/app/published-guides";
import { localPath } from "@/app/ui";
import { REGION_LABELS, type RegionCode } from "@/content/adventures/rewards";
import { regionGuides } from "@/content/beginner-guide";
import { RelicChip } from "./relic-chip";

const championBySlug = new Map(
  roster.flatMap((c) => {
    const slug = publishedGuides[c.id];
    return slug ? [[slug, c] as const] : [];
  }),
);

const regionOrder: readonly RegionCode[] = regionGuides.map((g) => g.region);

export function RegionPicks() {
  const { en, t } = useUi();
  const lang = en ? "en" : "ko";
  const [selectedRegion, setSelectedRegion] = useState<RegionCode | "">("");

  const visible = selectedRegion
    ? regionGuides.filter((entry) => entry.region === selectedRegion)
    : regionGuides;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-2">
        <div
          role="group"
          aria-label={t("regionFilter")}
          className="grid w-full grid-cols-4 gap-1.5 sm:flex sm:w-auto sm:flex-wrap"
        >
          <button
            type="button"
            aria-pressed={selectedRegion === ""}
            onClick={() => setSelectedRegion("")}
            className="selection-line inline-flex min-h-10 items-center justify-center rounded-[2px] border border-[#b9995c77] bg-[#131e30cc] px-2.5 text-[0.8125rem] font-semibold text-parchment transition-colors duration-150 ease-out hover:border-highlight hover:bg-[#1e2f4d] hover:text-title aria-[pressed=true]:border-highlight aria-[pressed=true]:bg-[#273d66] aria-[pressed=true]:text-accent"
          >
            {t("all")}
          </button>
          {regionOrder.map((code) => {
            const label = REGION_LABELS[code][lang];
            const active = selectedRegion === code;
            return (
              <button
                key={code}
                type="button"
                aria-pressed={active}
                aria-label={label}
                title={label}
                onClick={() => setSelectedRegion(active ? "" : code)}
                className="selection-line inline-flex min-h-10 items-center justify-center gap-1.5 rounded-[2px] border border-[#b9995c55] bg-[#131e30aa] px-2 text-[0.8125rem] font-medium text-parchment transition-colors duration-150 ease-out hover:border-highlight hover:bg-[#1e2f4d] hover:text-title aria-[pressed=true]:border-highlight aria-[pressed=true]:bg-[#273d66] aria-[pressed=true]:text-accent"
              >
                <Image
                  src={regionLogo(code)}
                  alt=""
                  width={20}
                  height={20}
                  unoptimized
                  className="size-5 shrink-0 object-contain"
                />
                <span className="hidden sm:inline">{label}</span>
              </button>
            );
          })}
        </div>
        {selectedRegion && (
          <div className="flex w-full items-center justify-between gap-2 text-sm sm:w-auto sm:justify-start">
            <span className="font-semibold text-accent sm:hidden">
              {REGION_LABELS[selectedRegion][lang]}
            </span>
            <button
              type="button"
              onClick={() => setSelectedRegion("")}
              className="inline-flex min-h-9 items-center rounded-[2px] border border-edge/60 bg-[#152033] px-3 text-[0.8125rem] font-semibold text-parchment hover:border-highlight hover:text-title"
            >
              {t("showAll")}
            </button>
          </div>
        )}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {visible.map((entry) => {
          const primary = championBySlug.get(entry.primary.slug);
          if (!primary) return null;
          const primaryName = en
            ? championNames[primary.id]
            : primary.name;

          return (
            <article
              key={entry.region}
              className="grid gap-y-4 rounded-[2px] border border-ornament/40 bg-[#111926e6] p-4 shadow-[0_6px_18px_#00000040] sm:p-5 md:row-span-4 md:grid-rows-subgrid"
            >
              <div className="flex items-center justify-between gap-2 border-b border-ornament/20 pb-3">
                <h3 className="flex items-center gap-2 text-base font-bold text-heading">
                  <Image
                    src={regionLogo(entry.region)}
                    alt=""
                    width={22}
                    height={22}
                    unoptimized
                    className="size-[22px] shrink-0 object-contain"
                  />
                  {REGION_LABELS[entry.region][lang]}
                </h3>
                <Link
                  href={localPath(`/champions/${entry.primary.slug}`, en)}
                  className="inline-flex min-h-9 shrink-0 items-center gap-1 rounded-[2px] border border-ornament/40 bg-[#182438] px-2.5 text-[0.8125rem] font-semibold text-accent transition-colors duration-150 ease-out hover:border-highlight hover:bg-[#223452] hover:text-title"
                >
                  {en ? "Guide" : "공략"}
                  <ArrowRight aria-hidden="true" size={14} />
                </Link>
              </div>

              <div className="flex items-start gap-3.5">
                <Link
                  href={localPath(`/champions/${entry.primary.slug}`, en)}
                  className="relative size-16 shrink-0 overflow-hidden rounded-full border-2 border-[#dfb866] bg-[#141219] transition-opacity hover:opacity-90"
                  aria-label={`${primaryName} ${en ? "guide" : "공략"}`}
                >
                  <Image
                    src={championThumbnail(primary.id, 240)}
                    alt=""
                    fill
                    unoptimized
                    style={{ objectPosition: `${primary.focus}% center` }}
                    className="object-cover"
                  />
                </Link>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                    <Link
                      href={localPath(`/champions/${entry.primary.slug}`, en)}
                      className="text-lg font-bold text-title hover:underline"
                    >
                      {primaryName}
                    </Link>
                    <span className="rounded-[2px] border border-status-ok-border/50 bg-status-ok-bg px-1.5 py-0.5 text-xs font-semibold text-status-ok-text">
                      {en ? "Top pick" : "1순위"}
                    </span>
                    {primary.icons.length > 1 && (
                      <span className="rounded-[2px] border border-status-info-border/50 bg-status-info-bg px-1.5 py-0.5 text-xs font-semibold text-status-info-text">
                        {en ? "Dual region" : "이중 지역"}
                      </span>
                    )}
                  </div>
                  <p className="mt-2 text-base leading-[1.65] text-copy">
                    <GuideText text={entry.primary.note[lang]} />
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap content-start items-start gap-2">
                {entry.primary.relicIds.map((relicId) => (
                  <RelicChip key={relicId} id={relicId} />
                ))}
              </div>

              <div className="flex flex-col border-t border-ornament/20 pt-3.5">
                {entry.alts.length > 0 && (
                  <>
                    <p className="text-sm font-semibold text-muted">
                      {en ? "Alternatives" : "함께 고려할 챔피언"}
                    </p>
                    <ul className="mt-2 space-y-2 text-[0.9375rem] text-copy">
                      {entry.alts.map((alt) => {
                        const champ = championBySlug.get(alt.slug);
                        if (!champ) return null;
                        const altName = en
                          ? championNames[champ.id]
                          : champ.name;
                        return (
                          <li
                            key={alt.slug}
                            className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5"
                          >
                            <Link
                              href={localPath(`/champions/${alt.slug}`, en)}
                              className="shrink-0 font-semibold text-parchment underline decoration-ornament/50 underline-offset-4 hover:text-title"
                            >
                              {altName}
                            </Link>
                            <span className="text-sm leading-relaxed text-muted">
                              <GuideText text={alt.note[lang]} />
                            </span>
                          </li>
                        );
                      })}
                    </ul>
                  </>
                )}

                {entry.dualTip && (
                  <p className="mt-3.5 rounded-[2px] border border-status-info-border/35 bg-status-info-bg/70 px-3.5 py-2.5 text-sm leading-relaxed text-status-info-text">
                    {entry.dualTip[lang]}
                  </p>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
