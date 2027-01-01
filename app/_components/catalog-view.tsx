"use client";
import { localPath, regionName } from "@/app/ui";
import { useUi } from "@/app/_components/locale";

import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import {
  bonusLabels,
  type BonusFilter,
  buildCatalogUrl,
  currentPatch,
  defaultCatalogFilters,
  filterChampions,
  parseCatalogParams,
  type CatalogChampion,
  type CatalogFilters,
  type CatalogSort,
  type Champion,
} from "../catalog";
import { CatalogControls } from "@/app/_components/catalog-controls";
import { SiteHeader } from "./site-header";
import { ChampionGrid } from "./champion-grid";
import { GuideDialog } from "./guide-dialog";
import { RegionFilter } from "./region-filter";
import { SiteFooter } from "./site-footer";

const bonusKeys = Object.keys(bonusLabels) as BonusFilter[];

const noop = () => {};

const englishSortLabels = {
  name: "Name",
  new: "Newest",
  easy: "Easiest",
  hard: "Hardest",
};
const sortLabels: Record<CatalogSort, string> = {
  name: "이름순",
  new: "신규순",
  easy: "쉬운순",
  hard: "어려운순",
};

function CatalogContent({
  items,
  filters,
  onUpdate,
  onSearchBlur,
  onReset,
}: {
  items: readonly CatalogChampion[];
  filters: CatalogFilters;
  onUpdate: (next: Partial<CatalogFilters>) => void;
  onSearchBlur?: () => void;
  onReset: () => void;
}) {
  const { en, t } = useUi();
  const [selected, setSelected] = useState<Champion | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const bonus = filters.bonus;

  useLayoutEffect(() => {
    if (!bonus) return;
    const saved = window.history.state?.runepathCatalog;
    if (saved?.url !== window.location.href) return;
    const frame = requestAnimationFrame(() => {
      if (saved.url !== window.location.href) return;
      window.scrollTo({ top: saved.y, behavior: "instant" });
      if (saved.focus)
        document.getElementById(saved.focus)?.focus({ preventScroll: true });
      const state = { ...window.history.state };
      delete state.runepathCatalog;
      window.history.replaceState(state, "");
    });
    return () => cancelAnimationFrame(frame);
  }, [bonus]);
  const results = useMemo(
    () => filterChampions(items, filters),
    [items, filters],
  );
  const hasFilter = Boolean(
    filters.bonus || filters.region || filters.query || filters.sort !== "name",
  );

  function openGuide(champion: Champion) {
    setSelected(champion);
    dialog.current?.showModal();
  }

  return (
    <div className="catalog-shell">
      <a
        href="#main"
        className="sr-only game-button px-4 py-2 text-sm text-title focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-50"
      >
        {t("skip")}
      </a>
      <SiteHeader active="champions" onReset={onReset} />
      <div
        className="catalog-scroll"
        onClickCapture={(event) => {
          if (
            !bonus ||
            event.button !== 0 ||
            event.ctrlKey ||
            event.metaKey ||
            event.altKey ||
            event.shiftKey ||
            !(event.target instanceof Element)
          )
            return;
          const link = event.target.closest("article a[href]");
          if (!link) return;
          // 필터 URL이 같아도 뒤로 돌아올 방문 기록에만 위치를 남긴다.
          window.history.replaceState(
            {
              ...window.history.state,
              runepathCatalog: {
                url: window.location.href,
                y: window.scrollY,
                focus: link.id,
              },
            },
            "",
          );
        }}
      >
        <main id="main" className="catalog-width shrink-0 py-5 desktop:py-6">
          <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
            <h1 className="text-xl font-bold tracking-tight text-title desktop:text-2xl">
              {t("champions")}
            </h1>
            <p className="text-[0.8125rem] font-medium text-muted desktop:text-sm">
              {t("championsTag")} {currentPatch}
            </p>
          </div>

          <section
            aria-label={t("championFilters")}
            className="rounded-[3px] border border-[#b9995c66] bg-[#0b1420cc] p-4 shadow-[inset_0_1px_0_#fff1be14,0_8px_20px_#0004] desktop:p-5"
          >
            <CatalogControls
              query={filters.query}
              onQuery={(query) => onUpdate({ query })}
              onSearchBlur={onSearchBlur}
              placeholder={t("search")}
              label={t("searchLabel")}
              sort={filters.sort}
              sortLabels={en ? englishSortLabels : sortLabels}
              onSort={(sort) => onUpdate({ sort })}
            />
            <fieldset className="mt-3 min-w-0 sm:mt-4">
              <legend className="mb-2 text-[0.8125rem] font-semibold text-ornament desktop:text-sm">
                {en ? "Shared bonuses" : "공용 보너스"}
              </legend>
              <select
                aria-label={en ? "Shared bonuses" : "공용 보너스"}
                value={filters.bonus}
                onChange={(event) =>
                  onUpdate({
                    bonus: event.target.value as CatalogFilters["bonus"],
                  })
                }
                className="min-h-11 w-full rounded-[2px] border border-edge bg-[#08101a] px-3 text-base font-semibold text-parchment focus:border-highlight sm:hidden"
              >
                <option value="">
                  {en ? "No bonus filter" : "선택 안 함"}
                </option>
                {bonusKeys.map((key) => (
                  <option key={key} value={key}>
                    {bonusLabels[key][en ? 1 : 0]}
                  </option>
                ))}
              </select>
              <div className="hidden flex-wrap gap-1.5 sm:flex">
                {bonusKeys.map((key) => (
                  <button
                    key={key}
                    type="button"
                    aria-pressed={filters.bonus === key}
                    onClick={() =>
                      onUpdate({ bonus: filters.bonus === key ? "" : key })
                    }
                    className="filter-check min-h-9 rounded-[2px] border border-[#b9995c99] bg-[#131e3099] px-2.5 py-1 text-[0.8125rem] font-semibold text-muted hover:border-highlight hover:text-parchment aria-pressed:border-highlight aria-pressed:bg-[#263b61] aria-pressed:text-accent desktop:text-sm"
                  >
                    {bonusLabels[key][en ? 1 : 0]}
                  </button>
                ))}
              </div>
            </fieldset>
            <div className="mt-3 sm:mt-4">
              <div className="mb-2 flex items-center justify-between gap-2 text-[0.8125rem] font-semibold text-ornament desktop:text-sm">
                <p id="filter-region-label">
                  {filters.bonus
                    ? en
                      ? "Applies to region"
                      : "적용 지역"
                    : t("region")}
                </p>
                {filters.region ? (
                  <span className="text-accent sm:hidden">
                    {en ? regionName(filters.region) : filters.region}
                  </span>
                ) : null}
              </div>
              <RegionFilter
                region={filters.region}
                onChange={(region) => onUpdate({ region })}
                labelledBy="filter-region-label"
              />
            </div>
          </section>

          <div className="mt-4 mb-3 flex min-h-9 flex-wrap items-center justify-between gap-2">
            <p
              role="status"
              aria-live="polite"
              className="text-sm font-medium text-muted tabular-nums"
            >
              {t("championCount")}{" "}
              <span className="font-bold text-accent">{results.length}</span>
              {t("people")}
            </p>
            {hasFilter ? (
              <button
                type="button"
                onClick={onReset}
                className="inline-flex min-h-9 items-center rounded-[2px] border border-[#b9995c88] bg-[#131e30aa] px-3 py-1 text-[0.8125rem] font-semibold text-parchment transition-colors hover:border-highlight hover:bg-[#1e2f4dcc] hover:text-title desktop:text-sm"
              >
                {t("reset")}
              </button>
            ) : null}
          </div>

          <ChampionGrid
            results={results}
            filters={filters}
            onSelect={openGuide}
            onReset={onReset}
          />
        </main>
        <SiteFooter />
      </div>
      <GuideDialog ref={dialog} champion={selected} />
    </div>
  );
}

export function CatalogFallback({
  items,
}: {
  items: readonly CatalogChampion[];
}) {
  return (
    <CatalogContent
      items={items}
      filters={defaultCatalogFilters}
      onUpdate={noop}
      onReset={noop}
    />
  );
}

export function CatalogView({ items }: { items: readonly CatalogChampion[] }) {
  const router = useRouter();
  const { en } = useUi();
  const searchParams = useSearchParams();
  const parsed = parseCatalogParams(searchParams);
  const [draftQuery, setDraftQuery] = useState<string | null>(null);
  const filters: CatalogFilters = {
    ...parsed,
    query: draftQuery ?? parsed.query,
  };

  useEffect(() => {
    function handlePopState() {
      setDraftQuery(null);
    }
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  useLayoutEffect(() => {
    return () => {
      setDraftQuery(null);
    };
  }, []);

  function syncUrl(nextFilters: CatalogFilters) {
    const nextUrl = buildCatalogUrl(nextFilters, window.location.search);
    router.replace(localPath(nextUrl, en), { scroll: false });
  }

  function updateFilters(patch: Partial<CatalogFilters>) {
    const nextFilters = { ...filters, ...patch };
    if (patch.query !== undefined && patch.query !== filters.query) {
      setDraftQuery(patch.query);
    }
    syncUrl(nextFilters);
  }

  function handleReset() {
    setDraftQuery(null);
    syncUrl(defaultCatalogFilters);
  }

  function handleSearchBlur() {
    if (draftQuery !== null && draftQuery.trim() === parsed.query) {
      setDraftQuery(null);
    }
  }

  return (
    <CatalogContent
      items={items}
      filters={filters}
      onUpdate={updateFilters}
      onSearchBlur={handleSearchBlur}
      onReset={handleReset}
    />
  );
}
