"use client";

import { useRef, useState } from "react";
import { filterChampions, type Champion } from "./catalog";
import { CatalogHeader } from "./_components/catalog-header";
import { ChampionGrid } from "./_components/champion-grid";
import { SiteFooter } from "./_components/site-footer";
import { GuideDialog } from "./_components/guide-dialog";

export default function Home() {
  const [query, setQuery] = useState("");
  const [region, setRegion] = useState("");
  const [selected, setSelected] = useState<Champion | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const results = filterChampions(query, region);

  function updateFilters(nextQuery: string, nextRegion: string) {
    setQuery(nextQuery);
    setRegion(nextRegion);
    list.current?.scrollTo(0, 0);
  }
  function reset() {
    updateFilters("", "");
  }
  function openGuide(champion: Champion) {
    setSelected(champion);
    dialog.current?.showModal();
  }

  return (
    <div className="flex h-dvh flex-col bg-[linear-gradient(#101821ed,#212c3de8_65%,#192335f5),url('/lor/champions/06SI012.webp')] bg-cover bg-center">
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
        onSearch={(value) => updateFilters(value, region)}
        onRegionChange={(value) => updateFilters(query, value)}
      />
      <div
        ref={list}
        className="flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain [scrollbar-color:#b59c7a_#17151c99] [scrollbar-width:thin]"
      >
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
