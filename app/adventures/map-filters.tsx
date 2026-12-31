"use client";

import { useEffect, useId, useRef } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { CheckCircle2, RotateCcw, Star, X } from "lucide-react";
import {
  CURRENCY_FILTERS,
  MAP_REGIONS,
  REGION_LABELS,
  getChampionFragmentName,
  type AdventureFilterState,
  type CurrencyFilterId,
  type FilteredAdventure,
  type MapRegion,
  type MapRegionId,
  type RegionCode,
  type RegionSummary,
} from "@/content/adventures";
import { regionLogo } from "@/app/catalog";
import { useModalDialog, useSheetViewport } from "./reward-panel";
import styles from "./world-map.module.css";

interface MapFiltersProps {
  en: boolean;
  filter: AdventureFilterState;
  hasActiveFilter: boolean;
  results: readonly FilteredAdventure[];
  campaignRegions: readonly MapRegion[];
  regionSummaries: ReadonlyMap<MapRegionId, RegionSummary>;
  totalAdventures: number;
  totalRemainingSteps: number;
  onChange: (patch: Partial<AdventureFilterState>) => void;
  onReset: () => void;
  onShowAllCampaigns: () => void;
  onSelectRegion: (regionId: MapRegionId) => void;
  onSelectAdventure: (regionId: MapRegionId, adventureId: string) => void;
  onClose: () => void;
}

const regionCodes = Object.keys(REGION_LABELS) as RegionCode[];
const enPlurals = new Intl.PluralRules("en-US");

function enCount(count: number, one: string, other: string): string {
  return `${count} ${enPlurals.select(count) === "one" ? one : other}`;
}

function regionLabel(code: RegionCode, en: boolean): string {
  return en ? REGION_LABELS[code].en : REGION_LABELS[code].ko;
}

export function MapFilters({
  en,
  filter,
  hasActiveFilter,
  results,
  campaignRegions,
  regionSummaries,
  totalAdventures,
  totalRemainingSteps,
  onChange,
  onReset,
  onShowAllCampaigns,
  onSelectRegion,
  onSelectAdventure,
  onClose,
}: MapFiltersProps) {
  const { isMobile, isShortMobile } = useSheetViewport();
  const titleId = useId();
  const panelRef = useRef<HTMLElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useModalDialog(panelRef, isMobile);

  useEffect(() => {
    if (panelRef.current) panelRef.current.scrollTop = 0;
    closeRef.current?.focus({ preventScroll: true });
  }, [isMobile]);

  const activeCurrencyMeta = filter.currency
    ? CURRENCY_FILTERS.find((item) => item.id === filter.currency)
    : undefined;
  const activeChampionName = filter.champion
    ? getChampionFragmentName(filter.champion)
    : null;
  const championLabel = activeChampionName
    ? en
      ? activeChampionName.en
      : activeChampionName.ko
    : filter.champion;

  const content = (
    <>
      <div
        aria-hidden="true"
        onClick={onClose}
        className="fixed inset-0 z-40 bg-black/50 md:hidden"
      />
      <aside
        ref={panelRef}
        id="worldmap-filter-drawer"
        role="dialog"
        aria-modal={isMobile ? "true" : "false"}
        aria-labelledby={titleId}
        className={`${styles.drawerEnter} thin-scrollbar fixed inset-x-0 bottom-0 z-50 flex flex-col overflow-y-auto overscroll-contain border-t-2 border-ornament/75 bg-[#0d1623]/98 shadow-[0_-12px_40px_#000b] backdrop-blur-md md:absolute md:inset-x-auto md:inset-y-0 md:start-0 md:z-20 md:max-h-none md:w-[min(90vw,380px)] md:border-t-0 md:border-e-2 md:shadow-[12px_0_40px_#000b] ${
          isShortMobile
            ? "max-h-[calc(100dvh-0.5rem)]"
            : "max-h-[min(86dvh,calc(100dvh-0.5rem))]"
        }`}
      >
        <div
          className={`z-10 border-b border-ornament/35 bg-[#0e1928]/95 backdrop-blur-sm md:sticky md:top-0 md:px-5 md:pt-5 md:pb-3.5 ${
            isShortMobile ? "px-3.5 pt-3 pb-2.5" : "px-4 pt-4 pb-3"
          }`}
        >
          <div className="flex items-center justify-between gap-2">
            <div className="min-w-0 flex-1">
              <h2 id={titleId} className="text-base leading-tight font-bold text-balance text-title">
                {en ? "Filters & adventures" : "필터 및 모험 목록"}
              </h2>
              <p
                role="status"
                aria-live="polite"
                className="mt-0.5 text-xs text-muted tabular-nums"
              >
                {en
                  ? `${results.length} of ${enCount(totalAdventures, "adventure", "adventures")} (${totalRemainingSteps} unclaimed)`
                  : `모험 ${results.length}/${totalAdventures}개 (남은 보상 ${totalRemainingSteps}개)`}
              </p>
            </div>
            <div className="-me-2 flex shrink-0 items-center gap-1">
              {hasActiveFilter && (
                <button
                  type="button"
                  onClick={onReset}
                  className="inline-flex min-h-9 items-center gap-1 rounded-[2px] border border-edge bg-[#131e30] px-2 text-xs font-semibold text-accent hover:border-highlight hover:text-title"
                >
                  <RotateCcw aria-hidden="true" className="size-3.5" />
                  <span>{en ? "Reset" : "초기화"}</span>
                </button>
              )}
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label={en ? "Close filters and list" : "필터 및 목록 닫기"}
                className="grid size-10 shrink-0 place-items-center rounded-[2px] border border-transparent text-muted transition-colors hover:border-ornament/50 hover:bg-white/5 hover:text-title focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-title"
              >
                <X aria-hidden="true" className="size-5" />
              </button>
            </div>
          </div>
        </div>

        <div className="space-y-4 p-4 md:p-5">
          <div className="space-y-2.5">
            <div className="grid gap-2">
              <label className="flex flex-wrap items-center justify-between gap-2 text-[0.8125rem] text-muted">
                <span className="font-semibold text-parchment">
                  {en ? "Reward" : "재화"}
                </span>
                <select
                  value={filter.currency}
                  onChange={(event) =>
                    onChange({ currency: event.target.value as CurrencyFilterId | "" })
                  }
                  className="min-h-10 min-w-0 flex-1 max-w-[14rem] rounded-[2px] border border-edge bg-[#131e30] px-2.5 py-1 text-base font-medium text-parchment hover:border-highlight focus:border-highlight md:min-h-9 md:text-[0.8125rem]"
                >
                  <option value="">{en ? "All rewards" : "전체 재화"}</option>
                  {CURRENCY_FILTERS.map((item) => (
                    <option key={item.id} value={item.id}>
                      {en ? item.en : item.ko}
                    </option>
                  ))}
                </select>
              </label>

              <label className="flex flex-wrap items-center justify-between gap-2 text-[0.8125rem] text-muted">
                <span className="font-semibold text-parchment">
                  {en ? "Reward region" : "보상 지역"}
                </span>
                <select
                  value={filter.rewardRegion}
                  onChange={(event) =>
                    onChange({ rewardRegion: event.target.value as RegionCode | "" })
                  }
                  className="min-h-10 min-w-0 flex-1 max-w-[14rem] rounded-[2px] border border-edge bg-[#131e30] px-2.5 py-1 text-base font-medium text-parchment hover:border-highlight focus:border-highlight md:min-h-9 md:text-[0.8125rem]"
                >
                  <option value="">{en ? "All reward regions" : "전체 보상 지역"}</option>
                  {regionCodes.map((code) => (
                    <option key={code} value={code}>
                      {regionLabel(code, en)}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            {filter.rewardRegion && (
              <p className="text-xs leading-relaxed text-muted">
                {en
                  ? "Showing rewards explicitly tied to this region. Random containers without a fixed region are hidden while a reward region filter is active."
                  : "이 지역으로 지정된 보상만 표시합니다. 지역이 정해지지 않은 무작위 용기는 보상 지역 필터를 해제하면 확인할 수 있습니다."}
              </p>
            )}

            <div className="flex flex-wrap items-center gap-2">
              <label className="inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-[2px] border border-edge bg-[#131e30] px-2.5 text-[0.8125rem] font-semibold text-parchment hover:border-highlight md:min-h-9">
                <input
                  type="checkbox"
                  checked={filter.unclaimedOnly}
                  onChange={(event) => onChange({ unclaimedOnly: event.target.checked })}
                  className="size-4 accent-[#ffdd8b]"
                />
                <span>{en ? "Unclaimed only" : "미획득만 보기"}</span>
              </label>

              {activeCurrencyMeta && (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-ornament/50 bg-[#1a283d] px-2.5 py-1 text-xs font-semibold text-accent">
                  <Image
                    src={activeCurrencyMeta.icon}
                    alt=""
                    width={16}
                    height={16}
                    unoptimized
                    className="size-4 shrink-0 object-contain"
                  />
                  {en ? activeCurrencyMeta.en : activeCurrencyMeta.ko}
                </span>
              )}

              {filter.champion && (
                <button
                  type="button"
                  onClick={() => onChange({ champion: "" })}
                  aria-label={
                    en
                      ? `Champion: ${championLabel}, clear filter`
                      : `전용 파편: ${championLabel} 필터 해제`
                  }
                  className="inline-flex min-h-9 items-center gap-1 rounded-full border border-highlight/70 bg-[#2b2416] px-2.5 text-xs font-semibold text-title hover:bg-[#3b301c]"
                >
                  <span>
                    {en
                      ? `Champion: ${championLabel}`
                      : `전용 파편: ${championLabel}`}
                  </span>
                  <X aria-hidden="true" className="size-3.5" />
                </button>
              )}
            </div>
          </div>

          <section aria-label={en ? "Jump to region" : "지역 바로가기"} className="space-y-2 border-t border-ornament/25 pt-3">
            <h3 className="text-xs font-bold text-heading">
              {en ? "Jump to region" : "지역 바로가기"}
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {campaignRegions.map((region) => {
                const summary = regionSummaries.get(region.id);
                const count = summary?.adventureCount ?? 0;
                const regionText = en ? region.en : region.ko;
                return (
                  <button
                    key={region.id}
                    type="button"
                    disabled={count === 0}
                    aria-label={
                      en
                        ? `${regionText}: ${enCount(count, "adventure", "adventures")}`
                        : `${regionText}: 모험 ${count}개`
                    }
                    onClick={() => onSelectRegion(region.id)}
                    className="inline-flex min-h-9 items-center gap-1.5 rounded-[2px] border border-ornament/55 bg-[#131f30] px-2 text-xs font-semibold text-parchment transition-colors hover:border-highlight hover:text-title disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <Image
                      src={regionLogo(region.id)}
                      alt=""
                      width={14}
                      height={14}
                      unoptimized
                      className="size-3.5 shrink-0 object-contain"
                    />
                    <span>{regionText}</span>
                    <span className="text-accent tabular-nums" aria-hidden="true">
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>

          <section className="space-y-2 border-t border-ornament/25 pt-3">
            <h3 className="text-xs font-bold text-heading tabular-nums">
              {hasActiveFilter
                ? en
                  ? `Matching adventures (${results.length})`
                  : `일치하는 모험 (${results.length})`
                : en
                  ? `All adventures (${results.length})`
                  : `전체 모험 (${results.length})`}
            </h3>

            {results.length === 0 ? (
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-[3px] border border-ornament/55 bg-[#121e2e]/85 px-3 py-2.5 text-[0.8125rem] text-muted">
                <span>
                  {en
                    ? "No adventures match the current filters."
                    : "현재 필터 조건에 맞는 모험이 없습니다."}
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  {filter.unclaimedOnly && (
                    <button
                      type="button"
                      onClick={() => onChange({ unclaimedOnly: false })}
                      className="min-h-9 font-semibold text-accent underline underline-offset-4 hover:text-title"
                    >
                      {en ? "Show completed" : "완료한 모험 포함"}
                    </button>
                  )}
                  {hasActiveFilter && (
                    <button
                      type="button"
                      onClick={onReset}
                      className="min-h-9 font-semibold text-accent underline underline-offset-4 hover:text-title"
                    >
                      {en ? "Reset filters" : "필터 초기화"}
                    </button>
                  )}
                  {filter.campaign !== "all" && (
                    <button
                      type="button"
                      onClick={onShowAllCampaigns}
                      className="min-h-9 font-semibold text-parchment underline underline-offset-4 hover:text-title"
                    >
                      {en ? "View all" : "전체 보기"}
                    </button>
                  )}
                </div>
              </div>
            ) : (
              <ul className="grid gap-1.5 sm:grid-cols-2 md:grid-cols-1">
                {results.map((entry) => {
                  const { adventure } = entry;
                  const mapRegion = MAP_REGIONS.find(
                    (region) => region.id === adventure.mapRegion,
                  );
                  const isZoe = adventure.guideSlug === "zoe";
                  return (
                    <li key={adventure.id}>
                      <button
                        type="button"
                        onClick={() => onSelectAdventure(adventure.mapRegion, adventure.id)}
                        className={`flex min-h-12 w-full items-center gap-2.5 rounded-[2px] border px-2 py-1.5 text-start transition-colors hover:bg-[#1a2b42] ${
                          isZoe
                            ? "border-[#f0ca80aa] bg-[#2a2214]/70"
                            : "border-ornament/55 bg-[#121e2e]/85"
                        }`}
                      >
                        <Image
                          src={adventure.boss.portrait}
                          alt=""
                          width={36}
                          height={36}
                          unoptimized
                          className={`size-9 shrink-0 rounded-full object-cover object-top ${
                            isZoe
                              ? "border-2 border-[#ffdd8b]"
                              : "border border-ornament/55"
                          }`}
                        />
                        <span className="min-w-0 flex-1">
                          <span className="flex items-center gap-1.5">
                            <strong
                              title={en ? adventure.boss.en : adventure.boss.ko}
                              className="truncate text-[0.8125rem] font-bold text-parchment"
                            >
                              {en ? adventure.boss.en : adventure.boss.ko}
                            </strong>
                            <span className="inline-flex shrink-0 items-center gap-0.5 text-xs font-semibold text-accent tabular-nums">
                              <Star
                                aria-hidden="true"
                                className="size-3 fill-[#f47745] text-[#ffbf68]"
                              />
                              {adventure.stars}
                            </span>
                            {isZoe && (
                              <span className="shrink-0 rounded-[2px] border border-[#ffdd8b]/70 bg-[#4b3813] px-1 text-[0.6875rem] leading-tight font-bold text-title">
                                {en ? "Guide" : "공략"}
                              </span>
                            )}
                            {adventure.campaign === "champion" &&
                              adventure.requiredChampion && (
                                <span className="shrink-0 rounded-[2px] border border-[#6fa8dc]/70 bg-[#142840] px-1 text-[0.6875rem] leading-tight font-semibold text-[#cde8ff]">
                                  {en
                                    ? `${adventure.requiredChampion.en} ${adventure.requiredChampion.stars}★`
                                    : `${adventure.requiredChampion.ko} ${adventure.requiredChampion.stars}성`}
                                </span>
                              )}
                          </span>
                          <span className="flex flex-wrap items-center gap-1 text-xs text-muted">
                            {mapRegion && (
                              <span className="inline-flex items-center gap-1">
                                <Image
                                  src={regionLogo(mapRegion.id)}
                                  alt=""
                                  width={14}
                                  height={14}
                                  unoptimized
                                  className="size-3.5 shrink-0 object-contain"
                                />
                                {en ? mapRegion.en : mapRegion.ko}
                              </span>
                            )}
                            <span className="tabular-nums">
                              {en
                                ? `/ ${entry.unclaimedMatchedSteps.length} unclaimed`
                                : `/ 미획득 ${entry.unclaimedMatchedSteps.length}개`}
                            </span>
                            {entry.hasGuaranteedMatch && (
                              <span className="rounded-[2px] border border-status-ok-border/55 bg-status-ok-bg px-1 text-[0.6875rem] leading-tight font-semibold text-status-ok-text">
                                {en ? "Guaranteed" : "확정"}
                              </span>
                            )}
                            {entry.hasRandomMatch && (
                              <span className="rounded-[2px] border border-edge/70 bg-status-warn-bg px-1 text-[0.6875rem] leading-tight font-semibold text-status-warn-text">
                                {en ? "Random" : "무작위 용기"}
                              </span>
                            )}
                            {entry.isComplete && (
                              <CheckCircle2
                                role="img"
                                aria-label={en ? "Completed" : "완료"}
                                className="size-3.5 shrink-0 text-[#7fe0ae]"
                              />
                            )}
                          </span>
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </section>
        </div>
      </aside>
    </>
  );

  // @container/adventure(container-type: inline-size)가 position: fixed 기준 박스를 가로채지 않도록 모바일에서는 body로 포털한다.
  if (isMobile && typeof document !== "undefined") {
    return createPortal(content, document.body);
  }
  return content;
}
