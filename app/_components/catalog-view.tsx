"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import {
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
import { CatalogHeader } from "./catalog-header";
import { ChampionGrid } from "./champion-grid";
import { GuideDialog } from "./guide-dialog";
import { RegionFilter } from "./region-filter";
import { SiteFooter } from "./site-footer";

const noop = () => {};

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
  const [selected, setSelected] = useState<Champion | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const results = useMemo(
    () => filterChampions(items, filters),
    [items, filters],
  );
  const hasFilter = Boolean(
    filters.region ||
      filters.query ||
      filters.sort !== "name",
  );

  function openGuide(champion: Champion) {
    setSelected(champion);
    dialog.current?.showModal();
  }

  return (
    <div className="catalog-shell">
      <a
        href="#main"
        className="sr-only game-button px-4 py-2 text-sm text-[#fff1be] focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-50"
      >
        본문으로 건너뛰기
      </a>
      <CatalogHeader onReset={onReset} />
      <div className="catalog-scroll">
        <main id="main" className="catalog-width shrink-0 py-5 desktop:py-6">
          <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
            <h1 className="text-xl font-bold tracking-tight text-[#fff1be] desktop:text-2xl">
              챔피언 목록
            </h1>
            <p className="text-[0.8125rem] font-medium text-[#cfc7b8] desktop:text-sm">
              챔피언의 길 공략 / 패치 {currentPatch}
            </p>
          </div>

          <section
            aria-label="챔피언 검색 및 필터"
            className="rounded-[3px] border border-[#b9995c66] bg-[#0b1420cc] p-4 shadow-[inset_0_1px_0_#fff1be14,0_8px_20px_#0004] desktop:p-5"
          >
            <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
              <div className="relative flex-1">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 20 20"
                  fill="none"
                  className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#d6ad66]"
                >
                  <circle
                    cx="8.5"
                    cy="8.5"
                    r="5.5"
                    stroke="currentColor"
                    strokeWidth="1.75"
                  />
                  <path
                    d="m13 13 4 4"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                  />
                </svg>
                <input
                  type="search"
                  value={filters.query}
                  onChange={(e) => onUpdate({ query: e.target.value })}
                  onBlur={onSearchBlur}
                  onKeyDown={(e) => {
                    if (e.key === "Escape" && filters.query) {
                      onUpdate({ query: "" });
                    }
                  }}
                  placeholder="이름 / 초성(ㅇㄹ) / 영문 검색"
                  aria-label="챔피언 이름, 초성, 영문, 별칭 검색"
                  className="min-h-11 w-full rounded-[2px] border border-[#ab9873] bg-[#08101acc] py-2 ps-9 pe-9 text-base text-[#f5efe2] placeholder-[#b8b0a0] transition-colors focus:border-[#f0ca80] desktop:min-h-10 desktop:py-1.5 desktop:text-sm [&::-webkit-search-cancel-button]:hidden"
                />
                {filters.query ? (
                  <button
                    type="button"
                    aria-label="검색어 지우기"
                    onClick={() => onUpdate({ query: "" })}
                    className="absolute end-1 top-1/2 flex size-9 -translate-y-1/2 items-center justify-center rounded-[2px] text-lg text-[#cfc7b8] transition-colors hover:text-[#fff1be]"
                  >
                    <span aria-hidden="true">×</span>
                  </button>
                ) : null}
              </div>

              <div className="relative shrink-0 sm:w-44">
                <select
                  aria-label="정렬 기준"
                  value={filters.sort}
                  onChange={(e) =>
                    onUpdate({ sort: e.target.value as CatalogSort })
                  }
                  className="min-h-11 w-full appearance-none rounded-[2px] border border-[#ab9873] bg-[#08101acc] py-2 ps-3 pe-8 text-base font-semibold text-[#f5efe2] transition-colors hover:border-[#f0ca80] focus:border-[#f0ca80] desktop:min-h-10 desktop:py-1.5 desktop:text-sm"
                >
                  {(Object.keys(sortLabels) as CatalogSort[]).map((key) => (
                    <option
                      key={key}
                      value={key}
                      className="bg-[#0b1420] text-[#f5efe2]"
                    >
                      정렬: {sortLabels[key]}
                    </option>
                  ))}
                </select>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 16 16"
                  fill="none"
                  className="pointer-events-none absolute end-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#d6ad66]"
                >
                  <path
                    d="m4 6 4 4 4-4"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </div>

            <div className="mt-4">
              <p
                id="filter-region-label"
                className="mb-2 text-[0.8125rem] font-semibold text-[#d6ad66] desktop:text-sm"
              >
                지역
              </p>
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
              className="text-sm font-medium text-[#cfc7b8] tabular-nums"
            >
              챔피언{" "}
              <span className="font-bold text-[#ffdd8b]">{results.length}</span>
              명
            </p>
            {hasFilter ? (
              <button
                type="button"
                onClick={onReset}
                className="inline-flex min-h-9 items-center rounded-[2px] border border-[#b9995c88] bg-[#131e30aa] px-3 py-1 text-[0.8125rem] font-semibold text-[#efe4cd] transition-colors hover:border-[#f0ca80] hover:bg-[#1e2f4dcc] hover:text-[#fff1be] desktop:text-sm"
              >
                필터 초기화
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
    if (nextUrl !== window.location.pathname + window.location.search) {
      window.history.replaceState(null, "", nextUrl);
    }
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
