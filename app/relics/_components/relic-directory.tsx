"use client";
import { useUi } from "@/app/_components/locale";

import { useEffect, useMemo, useRef } from "react";
import { SiteHeader } from "@/app/_components/site-header";
import { SiteFooter } from "@/app/_components/site-footer";
import { currentPatch } from "@/app/catalog";
import { filterAndSortRelics, type RelicEntry } from "../helpers";
import { RelicControls, type RelicControlsProps } from "./relic-controls";
import { RelicDetailContent } from "./relic-detail";
import { RelicList } from "./relic-list";
import { RelicDialog } from "./relic-dialog";
import { useRelicDirectory } from "./use-relic-directory";

const noop = () => {};
type ViewProps = RelicControlsProps & {
  hasSidebar: boolean;
  relicNames: Record<string, string>;
  selectedId: string;
  scrollTargetId?: string;
  onSelectRelic: (id: string) => void;
};
function RelicDirectoryView({
  hasSidebar,
  items,
  relicNames,
  query,
  rarity,
  sort,
  selectedId,
  scrollTargetId,
  onUpdateFilters,
  onSearchBlur,
  onSelectRelic,
  onReset,
}: ViewProps) {
  const { en, t } = useUi();
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!scrollTargetId || !hasSidebar) return;
    const el = listRef.current?.querySelector<HTMLElement>(
      `[data-relic-id="${scrollTargetId}"]`,
    );
    el?.scrollIntoView({ block: "nearest" });
  }, [scrollTargetId, hasSidebar]);

  const filtered = useMemo(
    () => filterAndSortRelics(items, query, rarity, sort),
    [items, query, rarity, sort],
  );

  const activeRelic = useMemo(() => {
    if (!hasSidebar || !filtered.length) return undefined;
    return (
      filtered.find((item) => item.id === selectedId) ??
      items.find((item) => item.id === selectedId) ??
      filtered[0]
    );
  }, [filtered, hasSidebar, items, selectedId]);

  return (
    <div className="catalog-shell">
      <a
        href="#main"
        className="sr-only game-button px-4 py-2 text-sm text-title focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-50"
      >
        {t("skip")}
      </a>
      <SiteHeader active="relics" onReset={onReset} />

      <div ref={listRef} className="catalog-scroll">
        <main id="main" className="catalog-width shrink-0 py-5 desktop:py-6">
          <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
            <h1 className="text-xl font-bold tracking-tight text-title desktop:text-2xl">
              {t("directory")}
            </h1>
            <p className="text-[0.8125rem] font-medium text-muted desktop:text-sm">
              {t("directoryTag")} {currentPatch}
            </p>
          </div>

          <RelicControls
            items={items}
            query={query}
            rarity={rarity}
            sort={sort}
            onUpdateFilters={onUpdateFilters}
            onSearchBlur={onSearchBlur}
            onReset={onReset}
            resultCount={filtered.length}
          />
          <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1fr)_380px] xl:grid-cols-[minmax(0,1fr)_420px]">
            <RelicList
              filtered={filtered}
              activeRelic={activeRelic}
              hasSidebar={hasSidebar}
              query={query}
              rarity={rarity}
              onSelectRelic={onSelectRelic}
              onReset={onReset}
            />

            <aside
              aria-label={t("relicDetails")}
              className="hidden lg:sticky lg:top-[calc(var(--header-h)+1.5rem)] lg:block"
            >
              <span role="status" className="sr-only">
                {activeRelic
                  ? en
                    ? `${activeRelic.name} selected, ${activeRelic.champions.length} champions`
                    : `${activeRelic.name} 선택됨, 추천 챔피언 ${activeRelic.champions.length}명`
                  : ""}
              </span>
              {hasSidebar && activeRelic && (
                <div className="thin-scrollbar max-h-[calc(100dvh-var(--header-h)-3rem)] overflow-y-auto overscroll-contain rounded-[3px] border border-[#b9995c66] bg-[#0e1726ee] p-5 shadow-[0_8px_28px_#0005]">
                  <RelicDetailContent
                    relic={activeRelic}
                    relicNames={relicNames}
                  />
                </div>
              )}
            </aside>
          </div>
        </main>
        <SiteFooter />
      </div>
    </div>
  );
}

export function RelicDirectoryFallback({
  items,
  relicNames,
}: {
  items: readonly RelicEntry[];
  relicNames: Record<string, string>;
}) {
  return (
    <RelicDirectoryView
      hasSidebar={false}
      items={items}
      relicNames={relicNames}
      query=""
      rarity=""
      sort="popular"
      selectedId={items[0]?.id ?? ""}
      onUpdateFilters={noop}
      onSelectRelic={noop}
      onReset={noop}
    />
  );
}

export function RelicDirectory({
  items,
  relicNames,
}: {
  items: readonly RelicEntry[];
  relicNames: Record<string, string>;
}) {
  const { modalRelic, handleDialogClose, viewProps } = useRelicDirectory(items);
  return (
    <>
      <RelicDirectoryView
        items={items}
        relicNames={relicNames}
        {...viewProps}
      />
      {modalRelic && (
        <RelicDialog
          relic={modalRelic}
          relicNames={relicNames}
          onClose={handleDialogClose}
        />
      )}
    </>
  );
}
