"use client";

import { Suspense, useEffect, useLayoutEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  buildCatalogUrl,
  filterChampions,
  parseCatalogParams,
  type Champion,
} from "./catalog";
import { CatalogHeader } from "./_components/catalog-header";
import { ChampionGrid } from "./_components/champion-grid";
import { SiteFooter } from "./_components/site-footer";
import { GuideDialog } from "./_components/guide-dialog";

const noop = () => {};

function CatalogContent({
  query,
  region,
  onUpdateFilters,
  onSearchBlur,
}: {
  query: string;
  region: string;
  onUpdateFilters: (nextQuery: string, nextRegion: string) => void;
  onSearchBlur?: () => void;
}) {
  const [selected, setSelected] = useState<Champion | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const results = filterChampions(query, region);

  function handleFilterChange(nextQuery: string, nextRegion: string) {
    onUpdateFilters(nextQuery, nextRegion);
    list.current?.scrollTo(0, 0);
  }
  function reset() {
    handleFilterChange("", "");
  }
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
      <CatalogHeader
        count={results.length}
        onReset={reset}
        query={query}
        region={region}
        onSearch={(value) => handleFilterChange(value, region)}
        onSearchBlur={onSearchBlur}
        onRegionChange={(value) => handleFilterChange(query, value)}
      />
      <div ref={list} className="catalog-scroll">
        <main id="main" className="shrink-0">
          <ChampionGrid
            results={results}
            query={query}
            region={region}
            onSelect={openGuide}
            onReset={reset}
          />
        </main>
        <SiteFooter />
      </div>
      <GuideDialog ref={dialog} champion={selected} />
    </div>
  );
}

function CatalogWithUrl() {
  const searchParams = useSearchParams();
  const parsed = parseCatalogParams(searchParams);
  const [draftQuery, setDraftQuery] = useState<string | null>(null);
  const query = draftQuery ?? parsed.query;
  const region = parsed.region;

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

  function updateFilters(nextQuery: string, nextRegion: string) {
    if (nextQuery !== query) {
      setDraftQuery(nextQuery);
    } else if (!nextQuery && !nextRegion) {
      setDraftQuery(null);
    }
    const nextUrl = buildCatalogUrl(
      nextQuery,
      nextRegion,
      window.location.search,
    );
    if (nextUrl !== window.location.pathname + window.location.search) {
      window.history.replaceState(null, "", nextUrl);
    }
  }

  function handleSearchBlur() {
    if (draftQuery !== null && draftQuery.trim() === parsed.query) {
      setDraftQuery(null);
    }
  }

  return (
    <CatalogContent
      query={query}
      region={region}
      onUpdateFilters={updateFilters}
      onSearchBlur={handleSearchBlur}
    />
  );
}

export default function Home() {
  return (
    <Suspense
      fallback={
        <CatalogContent query="" region="" onUpdateFilters={noop} />
      }
    >
      <CatalogWithUrl />
    </Suspense>
  );
}
