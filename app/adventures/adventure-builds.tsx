"use client";

import { useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useUi } from "@/app/_components/locale";
import { CatalogSearch, EmptyResults } from "@/app/_components/catalog-controls";
import { GuideParts } from "@/app/_components/guide-text";
import { Term } from "@/app/_components/guide-text/term";
import { PowerTerm, type AdventurePower } from "./adventure-power";
import type { GuidePart } from "@/content/glossary/match";
import { RegionFilter } from "@/app/_components/region-filter";
import { championThumbnail, matchesChampionQuery, regionIcons, regionLogo } from "@/app/catalog";
import {
  rarityLabels,
  rarityTextColors,
  type RelicRarity,
} from "@/app/relics/helpers";
import { relicThumbnail } from "@/content/glossary/relics";

const evidenceLabels = {
  guides: { ko: "여러 조이 공략에서 추천", en: "Multiple Zoe guides" },
  guideVideo: { ko: "조이 공략과 클리어 영상 일치", en: "Zoe guide and matching clear video" },
  guide: { ko: "조이 공략", en: "Zoe guide" },
  video: { ko: "조이 클리어 영상", en: "Zoe clear video" },
  sheet: { ko: "조이 클리어 기록", en: "Reported Zoe clear" },
};

export type AdventureBuildItem = {
  id: string;
  condition: GuidePart[];
  tip: GuidePart[];
  evidence: keyof typeof evidenceLabels;
  sample?: { players: number; stars: number };
  references: React.ReactNode;
  relics: { id: string; name: string; effect: string; rarity: RelicRarity }[];
  rune?: AdventurePower & { required: boolean };
};

export type AdventureChampionGroup = {
  slug: string;
  guidePath: string;
  championId: string;
  focus: number;
  name: string;
  alternateName: string;
  icons: string[];
  regions: string;
  builds: AdventureBuildItem[];
};

const regionKeys = Object.keys(regionIcons);

export function AdventureBuilds({
  champions,
}: {
  champions: AdventureChampionGroup[];
}) {
  const { en, t } = useUi();
  const [query, setQuery] = useState("");
  const [region, setRegion] = useState("");
  const headingRef = useRef<HTMLHeadingElement>(null);

  const disabledRegions = useMemo(() => {
    const disabled = new Set<string>();
    for (const name of regionKeys) {
      const code = regionIcons[name];
      if (!champions.some((champ) => champ.icons.includes(code))) {
        disabled.add(name);
      }
    }
    return disabled;
  }, [champions]);

  const matches = champions.filter(
    (champ) =>
      (!region || champ.icons.includes(regionIcons[region])) &&
      matchesChampionQuery(champ, query),
  );
  const buildCount = matches.reduce((sum, champ) => sum + champ.builds.length, 0);

  return (
    <section
      aria-labelledby="champion-builds-heading"
      className="break-keep [overflow-wrap:anywhere]"
    >
      <div className="flex flex-col gap-4 border-b border-ornament/40 pb-5">
        <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-2">
          <div>
            <h2
              id="champion-builds-heading"
              ref={headingRef}
              tabIndex={-1}
              className="text-xl font-bold text-title focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-title sm:text-2xl"
            >
              {en ? "Champion builds" : "챔피언별 공략"}
            </h2>
            <p role="status" className="mt-1 text-sm text-muted tabular-nums">
              {en
                ? `${matches.length} champion${matches.length === 1 ? "" : "s"} / ${buildCount} build${buildCount === 1 ? "" : "s"}`
                : `챔피언 ${matches.length}명 / 조합 ${buildCount}개`}
            </p>
          </div>
          {region && (
            <button
              type="button"
              onClick={() => {
                setRegion("");
                headingRef.current?.focus();
              }}
              className="min-h-11 rounded-[2px] border border-edge bg-[#131e30] px-3 text-sm font-semibold text-accent hover:border-highlight hover:text-title sm:hidden"
            >
              {en ? "Show all regions" : "전체 지역 보기"}
            </button>
          )}
        </div>

        <p className="text-sm leading-6 text-muted">
          {en
            ? "Builds from multiple Zoe guides come first, followed by guides with clear videos, then individual guides or videos. Sheet counts show distinct players per build as of Dec 27, 2026. Stars are examples."
            : "여러 조이 공략에서 추천한 조합을 먼저 소개합니다. 다음은 공략과 클리어 영상이 일치하는 조합, 개별 공략이나 영상, 공략표 기록 순입니다. 2026년 12월 27일 공략표에서 같은 조합을 쓴 사람은 한 번씩만 셌습니다. 별 등급은 사용 예시입니다."}
        </p>
        <CatalogSearch
          query={query}
          onQuery={setQuery}
          label={t("searchLabel")}
          placeholder={t("search")}
        />
        <RegionFilter
          region={region}
          onChange={setRegion}
          disabledRegions={disabledRegions}
        />
      </div>

      {!matches.length ? (
        <div className="mt-6">
          <EmptyResults
            message={en ? "No matching champion builds." : "조건에 맞는 챔피언 공략이 없습니다."}
            action={t("showAll")}
            onReset={() => {
              setQuery("");
              setRegion("");
              headingRef.current?.focus();
            }}
          />
        </div>
      ) : (
        <div className="mt-6 flex flex-col gap-4">
          {matches.map((champ) => (
            <article
              key={champ.slug}
              className="rounded-md border border-ornament/45 bg-[#101b28]/90 p-4 sm:p-5"
            >
              <header className="flex flex-wrap items-center justify-between gap-3 border-b border-ornament/30 pb-4">
                <div className="flex min-w-0 items-center gap-3">
                  <span className="relative block size-14 shrink-0 rounded-full border-2 border-[#bc9658] bg-[#0a1019] p-0.5 sm:size-16">
                    <Image
                      unoptimized
                      src={championThumbnail(champ.championId, 240)}
                      alt=""
                      width={64}
                      height={64}
                      style={{ objectPosition: champ.focus + "% center" }}
                      className="size-full rounded-full object-cover"
                    />
                    <Image
                      unoptimized
                      src={regionLogo(
                        region ? regionIcons[region] : champ.icons[0],
                      )}
                      width={22}
                      height={22}
                      alt=""
                      className="absolute -right-1 -bottom-1 size-5.5 rounded-full border border-ornament bg-[#101925] p-0.5"
                    />
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-lg font-bold leading-snug text-title sm:text-xl">
                      {champ.name}
                    </h3>
                    <p className="mt-0.5 text-sm text-muted">
                      {champ.regions}
                      {champ.builds.length > 1 && (
                        <span>
                          {" "}
                          /{" "}
                          {en
                            ? `${champ.builds.length} builds`
                            : `조합 ${champ.builds.length}개`}
                        </span>
                      )}
                    </p>
                  </div>
                </div>
                <Link
                  href={champ.guidePath + "#relics"}
                  aria-label={
                    en
                      ? `Full guide for ${champ.name}`
                      : `${champ.name} 공략 보기`
                  }
                  className="game-button inline-flex min-h-11 shrink-0 items-center gap-1.5 px-3.5 py-2 text-sm text-accent hover:text-title"
                >
                  {en ? "Full guide" : "공략 보기"}
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </header>

              <div className="divide-y divide-ornament/25">
                {champ.builds.map((build, idx) => (
                  <section key={build.id} className="pt-4 not-last:pb-4">
                    {(build.condition.length > 0 || champ.builds.length > 1) && (
                      <h4 className="mb-3 text-sm font-bold text-heading">
                        {build.condition.length > 0 ? (
                          <GuideParts parts={build.condition} guidePath={champ.guidePath} />
                        ) : en ? `Build ${idx + 1}` : `조합 ${idx + 1}`}
                      </h4>
                    )}

                    <ul className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                      {build.relics.map((relic, relicIdx) => (
                        <li key={`${relic.id}-${relicIdx}`} className="min-w-0">
                          <Term
                            entry={{
                              kind: "relic",
                              id: relic.id,
                              name: relic.name,
                              description: relic.effect,
                              src: relicThumbnail(relic.id),
                            }}
                            triggerClassName={`flex min-h-14 w-full cursor-help items-center gap-2.5 rounded-sm border border-ornament/25 bg-[#0c1420]/85 px-2.5 py-2 text-start text-sm font-medium transition-colors hover:border-ornament/70 hover:bg-[#172538] focus-visible:outline-2 focus-visible:outline-accent ${rarityTextColors[relic.rarity]}`}
                            label={
                              <>
                                <Image
                                  unoptimized
                                  src={relicThumbnail(relic.id)}
                                  width={44}
                                  height={44}
                                  alt=""
                                  className="size-11 shrink-0"
                                />
                                <span className="min-w-0 leading-snug">
                                  <span className="block">{relic.name}</span>
                                  <span className="mt-0.5 block text-xs font-normal text-muted">
                                    {en ? relic.rarity : rarityLabels[relic.rarity]}
                                  </span>
                                </span>
                              </>
                            }
                          />
                        </li>
                      ))}
                    </ul>

                    {build.rune && (
                      <div className="mt-3">
                        <PowerTerm
                          power={build.rune}
                          badge={
                            <span
                              className={
                                build.rune.required
                                  ? "rounded border border-[#fcd57e66] bg-[#fcd57e18] px-1.5 py-0.5 text-xs font-bold text-[#ffdc90]"
                                  : "rounded border border-[#8eb2cf55] bg-[#19394f66] px-1.5 py-0.5 text-xs font-bold text-[#c9d8e4]"
                              }
                            >
                              {build.rune.required
                                ? t("requiredRune")
                                : t("recommendedRune")}
                            </span>
                          }
                        />
                      </div>
                    )}

                    <p className="mt-3 text-sm leading-6 text-parchment/95 sm:text-[0.9375rem]">
                      <GuideParts parts={build.tip} guidePath={champ.guidePath} />
                    </p>
                    <p className="mt-2 text-sm text-muted">
                      {en ? evidenceLabels[build.evidence].en : evidenceLabels[build.evidence].ko}
                      {build.sample && (
                        en
                          ? ` / ${build.sample.players} player${build.sample.players === 1 ? "" : "s"} on sheet / ${build.sample.stars}★ example`
                          : ` / 공략표 ${build.sample.players}명 / ${build.sample.stars}성 사례`
                      )}
                    </p>
                    {build.references}
                  </section>
                ))}
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
