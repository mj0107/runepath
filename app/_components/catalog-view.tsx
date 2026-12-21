"use client";
import { regionName, localPath } from "@/app/ui";
import { useUi } from "@/app/_components/locale";

import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import {
  regionIcons,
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
  const results = useMemo(
    () => filterChampions(items, filters),
    [items, filters],
  );
  const hasFilter = Boolean(
    filters.region || filters.query || filters.sort !== "name",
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
      <div className="catalog-scroll">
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
            >
              <div className="relative min-w-0 flex-[1.5] sm:hidden">
                <select
                  aria-label={t("regionFilter")}
                  value={filters.region}
                  onChange={(e) => onUpdate({ region: e.target.value })}
                  className="min-h-11 w-full appearance-none rounded-[2px] border border-edge bg-[#08101acc] py-2 ps-3 pe-8 text-base font-semibold text-[#f5efe2] transition-colors hover:border-highlight focus:border-highlight"
                >
                  <option value="" className="bg-[#0b1420] text-[#f5efe2]">
                    {t("allRegions")}
                  </option>
                  {Object.keys(regionIcons).map((name) => (
                    <option
                      key={name}
                      value={name}
                      className="bg-[#0b1420] text-[#f5efe2]"
                    >
                      {en ? regionName(name) : name}
                    </option>
                  ))}
                </select>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 16 16"
                  fill="none"
                  className="pointer-events-none absolute end-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ornament"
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
            </CatalogControls>
            <div className="mt-4 hidden sm:block">
              <p
                id="filter-region-label"
                className="mb-2 text-[0.8125rem] font-semibold text-ornament desktop:text-sm"
              >
                {t("region")}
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
