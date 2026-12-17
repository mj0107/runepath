"use client";

import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { CatalogHeader } from "@/app/_components/catalog-header";
import { Dialog } from "@/app/_components/dialog";
import { SiteFooter } from "@/app/_components/site-footer";
import { championThumbnail, currentPatch } from "@/app/catalog";
import {
  buildRelicUrl,
  filterAndSortRelics,
  parseRelicParams,
  rarityLabels,
  rarityOrder,
  rarityTextColors,
  type RelicEntry,
  type RelicRarity,
  type RelicSort,
} from "../helpers";

const noop = () => {};

function RelicDetailContent({
  relic,
  relicNames,
  hideTitle = false,
}: {
  relic: RelicEntry;
  relicNames: Record<string, string>;
  hideTitle?: boolean;
}) {
  return (
    <div className="space-y-4">
      <div className="flex items-start gap-3.5">
        <Image
          src={`/lor/relics/${relic.id}.png`}
          alt=""
          width={64}
          height={64}
          unoptimized
          className="size-16 shrink-0 object-contain"
        />
        <div className="min-w-0 flex-1">
          {!hideTitle && (
            <h2 className="text-xl font-bold text-balance text-[#ffe2aa]">
              {relic.name}
            </h2>
          )}
          <div className="mt-1 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[0.8125rem]">
            <span className={`font-semibold ${rarityTextColors[relic.rarity]}`}>
              {rarityLabels[relic.rarity]}
            </span>
            <span className="text-[#edbc64] tabular-nums">
              {relic.champions.length > 0
                ? `추천 챔피언 ${relic.champions.length}명`
                : "추천 조합 없음"}
            </span>
          </div>
          <p className="mt-2.5 text-[0.9375rem] leading-relaxed whitespace-pre-line text-pretty break-keep text-[#ddd9d6]">
            {relic.effect}
          </p>
        </div>
      </div>

      <div className="border-t border-[#d6ad6633] pt-4">
        <h3 className="mb-3 text-base font-bold text-[#efc578]">
          이 유물을 쓰는 챔피언
        </h3>
        {relic.champions.length === 0 ? (
          <p className="rounded-[2px] border border-[#b9995c33] bg-[#10192599] px-4 py-5 text-center text-sm text-pretty break-keep text-[#cfc7b8]">
            현재 등록된 추천 조합에 포함된 챔피언이 없습니다.
          </p>
        ) : (
          <ul className="space-y-2.5">
            {relic.champions.map((champ) => (
              <li key={champ.id}>
                <Link
                  href={`/champions/${champ.slug}#relics`}
                  className="block rounded-[2px] border border-[#b9995c99] bg-[#131e30b3] p-3 transition-[background-color,border-color] duration-150 ease-out hover:border-[#f0ca80] hover:bg-[#1a2942cc]"
                >
                  <div className="flex items-center gap-3">
                    <div className="relative size-11 shrink-0 overflow-hidden rounded-full border border-[#ab9873] bg-[#141219]">
                      <Image
                        src={championThumbnail(champ.id, 384)}
                        alt=""
                        fill
                        unoptimized
                        className="object-cover outline outline-offset-[-1px] outline-white/10"
                        style={{ objectPosition: `${champ.focus}% center` }}
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-baseline justify-between gap-x-2">
                        <span className="font-bold text-[#f4bf51]">
                          {champ.name}
                        </span>
                        <span className="text-[0.8125rem] text-[#cfc7b8]">
                          {champ.region}
                        </span>
                      </div>
                      <ul className="mt-1.5 space-y-2">
                        {champ.builds.map((build, idx) => (
                          <li
                            key={`${build.title}-${idx}`}
                            className="border-t border-[#b9995c26] pt-1.5 first:border-0 first:pt-0"
                          >
                            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-sm">
                              <span className="font-semibold text-[#eee4d4]">
                                {build.title}
                              </span>
                              {build.count > 1 && (
                                <span className="rounded-[2px] border border-[#f0ca8088] bg-[#324c7e66] px-1.5 py-0.5 text-xs font-bold text-[#ffdc90] tabular-nums">
                                  ×{build.count}
                                </span>
                              )}
                            </div>
                            <p className="mt-0.5 text-[0.8125rem] text-[#bdb7af]">
                              {build.condition}
                            </p>
                            <div className="mt-1.5 flex items-center gap-1.5">
                              {build.slots.map((slotId, slotIdx) => {
                                const isCurrent = slotId === relic.id;
                                const slotName = relicNames[slotId] ?? slotId;
                                return (
                                  <span
                                    key={`${slotId}-${slotIdx}`}
                                    title={slotName}
                                    className={`inline-flex size-7 items-center justify-center rounded-[2px] border ${
                                      isCurrent
                                        ? "border-[#f0ca80] bg-[#324c7e88]"
                                        : "border-[#b9995c44] bg-[#0e1624aa] opacity-80"
                                    }`}
                                  >
                                    <Image
                                      src={`/lor/relics/${slotId}.png`}
                                      alt={slotName}
                                      width={22}
                                      height={22}
                                      unoptimized
                                      className="size-5.5 object-contain"
                                    />
                                  </span>
                                );
                              })}
                            </div>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

type ViewProps = {
  items: readonly RelicEntry[];
  relicNames: Record<string, string>;
  query: string;
  rarity: RelicRarity | "";
  sort: RelicSort;
  selectedId: string;
  scrollTargetId?: string;
  onUpdateFilters: (
    nextQuery: string,
    nextRarity: RelicRarity | "",
    nextSort: RelicSort,
  ) => void;
  onSearchBlur?: () => void;
  onSelectRelic: (id: string) => void;
  onReset: () => void;
};

const sortLabels: Record<RelicSort, string> = {
  popular: "추천순",
  name: "이름순",
};

const chipBase =
  "inline-flex min-h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-[2px] border border-[#b9995c99] bg-[#131e3099] px-2.5 py-1 text-[0.8125rem] font-semibold tracking-tight text-[#cfc7b8] transition-[background-color,border-color,color,box-shadow] duration-150 ease-out hover:border-[#f0ca80] hover:bg-[#1e2f4db3] hover:text-[#efe4cd] aria-pressed:border-[#f0ca80] aria-pressed:bg-linear-to-b aria-pressed:from-[#324c7e] aria-pressed:to-[#182233] aria-pressed:text-[#ffdd8b] aria-pressed:shadow-[inset_0_1px_0_#fff1be38,0_0_10px_#e6ac5b38] desktop:text-sm";

function RelicDirectoryView({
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
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!scrollTargetId || !window.matchMedia("(min-width: 1024px)").matches)
      return;
    const el = listRef.current?.querySelector<HTMLElement>(
      `[data-relic-id="${scrollTargetId}"]`,
    );
    el?.scrollIntoView({ block: "nearest" });
  }, [scrollTargetId]);

  const rarityCounts = useMemo(() => {
    const counts: Record<RelicRarity, number> = {
      Epic: 0,
      Rare: 0,
      Common: 0,
    };
    for (const item of items) {
      counts[item.rarity] += 1;
    }
    return counts;
  }, [items]);

  const filtered = useMemo(
    () => filterAndSortRelics(items, query, rarity, sort),
    [items, query, rarity, sort],
  );

  const activeRelic = useMemo(() => {
    if (!filtered.length) return items.find((item) => item.id === selectedId);
    return (
      filtered.find((item) => item.id === selectedId) ??
      items.find((item) => item.id === selectedId) ??
      filtered[0]
    );
  }, [filtered, items, selectedId]);

  const trimmedQuery = query.trim();
  const rarityLabel = rarity ? rarityLabels[rarity] : "";
  const emptyMessage =
    rarityLabel && trimmedQuery
      ? `‘${rarityLabel}’ 등급에서 ‘${trimmedQuery}’에 해당하는 유물이 없습니다.`
      : trimmedQuery
        ? `‘${trimmedQuery}’에 해당하는 유물이 없습니다.`
        : rarityLabel
          ? `‘${rarityLabel}’ 등급에 해당하는 유물이 없습니다.`
          : "조건에 맞는 유물이 없습니다.";

  const hasFilter = Boolean(query || rarity || sort !== "popular");

  function changeFilters(
    nextQuery: string,
    nextRarity: RelicRarity | "",
    nextSort: RelicSort,
  ) {
    onUpdateFilters(nextQuery, nextRarity, nextSort);
  }

  return (
    <div className="catalog-shell">
      <a
        href="#main"
        className="sr-only game-button px-4 py-2 text-sm text-[#fff1be] focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-50"
      >
        본문으로 건너뛰기
      </a>
      <CatalogHeader active="relics" onReset={onReset} />

      <div ref={listRef} className="catalog-scroll">
        <main id="main" className="catalog-width shrink-0 py-5 desktop:py-6">
          <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
            <h1 className="text-xl font-bold tracking-tight text-[#fff1be] desktop:text-2xl">
              유물 도감
            </h1>
            <p className="text-[0.8125rem] font-medium text-[#cfc7b8] desktop:text-sm">
              유물별 추천 챔피언 역검색 · 패치 {currentPatch}
            </p>
          </div>

          <section
            aria-label="유물 검색 및 필터"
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
                  name="q"
                  value={query}
                  onChange={(event) =>
                    changeFilters(event.target.value, rarity, sort)
                  }
                  onBlur={onSearchBlur}
                  onKeyDown={(event) => {
                    if (event.key === "Escape" && query) {
                      changeFilters("", rarity, sort);
                    }
                  }}
                  placeholder="이름 · 효과 검색 (예: 메아리)"
                  aria-label="유물 이름, 효과 검색"
                  className="min-h-11 w-full rounded-[2px] border border-[#ab9873] bg-[#08101acc] py-2 ps-9 pe-9 text-base text-[#f5efe2] placeholder-[#b8b0a0] transition-colors focus:border-[#f0ca80] desktop:min-h-10 desktop:py-1.5 desktop:text-sm [&::-webkit-search-cancel-button]:hidden"
                />
                {query ? (
                  <button
                    type="button"
                    aria-label="검색어 지우기"
                    onClick={() => changeFilters("", rarity, sort)}
                    className="absolute end-1 top-1/2 flex size-9 -translate-y-1/2 items-center justify-center rounded-[2px] text-lg text-[#cfc7b8] transition-colors hover:text-[#fff1be]"
                  >
                    <span aria-hidden="true">×</span>
                  </button>
                ) : null}
              </div>

              <div className="relative shrink-0 sm:w-44">
                <select
                  aria-label="정렬 기준"
                  value={sort}
                  onChange={(event) =>
                    changeFilters(query, rarity, event.target.value as RelicSort)
                  }
                  className="min-h-11 w-full appearance-none rounded-[2px] border border-[#ab9873] bg-[#08101acc] py-2 ps-3 pe-8 text-base font-semibold text-[#f5efe2] transition-colors hover:border-[#f0ca80] focus:border-[#f0ca80] desktop:min-h-10 desktop:py-1.5 desktop:text-sm"
                >
                  {(Object.keys(sortLabels) as RelicSort[]).map((key) => (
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
                id="filter-rarity-label"
                className="mb-2 text-[0.8125rem] font-semibold text-[#d6ad66] desktop:text-sm"
              >
                등급
              </p>
              <div
                role="group"
                aria-labelledby="filter-rarity-label"
                className="flex flex-wrap items-center gap-1.5"
              >
                <button
                  type="button"
                  aria-pressed={!rarity}
                  onClick={() => changeFilters(query, "", sort)}
                  className={chipBase}
                >
                  <span>전체</span>
                  <span
                    className={`text-[0.8125rem] tabular-nums ${
                      !rarity ? "text-[#ffdd8b]" : "text-[#b8b0a0]"
                    }`}
                  >
                    {items.length}
                  </span>
                </button>
                {rarityOrder.map((key) => {
                  const selected = rarity === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      aria-pressed={selected}
                      onClick={() =>
                        changeFilters(query, selected ? "" : key, sort)
                      }
                      className={chipBase}
                    >
                      <span className={selected ? "" : rarityTextColors[key]}>
                        {rarityLabels[key]}
                      </span>
                      <span
                        className={`text-[0.8125rem] tabular-nums ${
                          selected ? "text-[#ffdd8b]" : "text-[#b8b0a0]"
                        }`}
                      >
                        {rarityCounts[key]}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </section>

          <div className="mt-4 mb-3 flex min-h-9 flex-wrap items-center justify-between gap-2">
            <p
              role="status"
              aria-live="polite"
              className="text-sm font-medium text-[#cfc7b8] tabular-nums"
            >
              유물{" "}
              <span className="font-bold text-[#ffdd8b]">
                {filtered.length}
              </span>
              개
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

          <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1fr)_380px] xl:grid-cols-[minmax(0,1fr)_420px]">
            <section aria-label="유물 목록" className="min-w-0">
          {!filtered.length ? (
            <div className="rounded-[2px] border border-[#b9995c44] bg-[#0e1624aa] px-4 py-8 text-center text-base">
              <p className="break-keep">{emptyMessage}</p>
              <p className="mt-1.5 text-sm text-[#cfc7b8]">
                검색어를 바꾸거나 필터를 초기화해 보세요.
              </p>
              <button
                type="button"
                className="game-button mx-auto mt-4 block px-4 py-3"
                onClick={onReset}
              >
                전체 유물 보기
              </button>
            </div>
          ) : (
            <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {filtered.map((item) => {
                const isSelected = activeRelic?.id === item.id;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      data-relic-id={item.id}
                      aria-pressed={isSelected}
                      onClick={() => onSelectRelic(item.id)}
                      className={`flex h-full w-full items-start gap-3 rounded-[2px] border p-3.5 text-start transition-[background-color,border-color,box-shadow] duration-150 ease-out ${
                        isSelected
                          ? "border-[#f0ca80] bg-linear-to-b from-[#23375c] to-[#131d2e] shadow-[inset_0_1px_0_#fff1be2e,0_0_12px_#e6ac5b2b]"
                          : "border-[#b9995cb3] bg-[#101927cc] hover:border-[#f0ca80] hover:bg-[#162338dd]"
                      }`}
                    >
                      <Image
                        src={`/lor/relics/${item.id}.png`}
                        alt=""
                        width={56}
                        height={56}
                        unoptimized
                        className="size-14 shrink-0 object-contain"
                      />
                      <span className="block min-w-0 flex-1">
                        <span className="flex items-start justify-between gap-2">
                          <strong className="leading-snug font-bold text-[#fff0d6]">
                            {item.name}
                          </strong>
                          <span
                            className={`shrink-0 text-[0.8125rem] font-semibold tabular-nums ${
                              item.champions.length > 0
                                ? "text-[#edbc64]"
                                : "text-[#b8b0a0]"
                            }`}
                          >
                            {item.champions.length > 0
                              ? `추천 ${item.champions.length}명`
                              : "추천 없음"}
                          </span>
                        </span>
                        <span
                          className={`mt-0.5 block text-[0.8125rem] font-semibold ${rarityTextColors[item.rarity]}`}
                        >
                          {rarityLabels[item.rarity]}
                        </span>
                        <span className="mt-1.5 line-clamp-2 block text-[0.8125rem] leading-relaxed whitespace-pre-line text-pretty break-keep text-[#ccc9ca]">
                          {item.effect}
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </section>

        <aside
          aria-label="유물 상세 및 추천 챔피언"
          className="hidden lg:sticky lg:top-6 lg:block"
        >
          <span role="status" className="sr-only">
            {activeRelic
              ? `${activeRelic.name} 선택됨, 추천 챔피언 ${activeRelic.champions.length}명`
              : ""}
          </span>
          {activeRelic && (
            <div className="thin-scrollbar max-h-[calc(100dvh-8rem)] overflow-y-auto overscroll-contain rounded-[3px] border border-[#b9995c66] bg-[#0e1726ee] p-5 shadow-[0_8px_28px_#0005]">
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
  const searchParams = useSearchParams();
  const validIds = useMemo(
    () => new Set(items.map((item) => item.id)),
    [items],
  );
  const parsed = parseRelicParams(searchParams, validIds);
  const [draftQuery, setDraftQuery] = useState<string | null>(null);
  const [mobileDialogId, setMobileDialogId] = useState("");
  const query = draftQuery ?? parsed.query;
  const rarity = parsed.rarity;
  const sort = parsed.sort;
  const selectedId = parsed.relic;
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    function handlePopState() {
      setDraftQuery(null);
      setMobileDialogId("");
    }
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  useEffect(() => {
    if (
      parsed.relic &&
      window.matchMedia("(max-width: 1023px)").matches &&
      !dialogRef.current?.open
    ) {
      dialogRef.current?.showModal();
    }
  }, [parsed.relic]);

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    return () => {
      dialog?.close();
      setDraftQuery(null);
      setMobileDialogId("");
    };
  }, []);

  function syncUrl(
    nextQuery: string,
    nextRarity: RelicRarity | "",
    nextSort: RelicSort,
    nextRelic: string,
  ) {
    const nextUrl = buildRelicUrl(
      { query: nextQuery, rarity: nextRarity, sort: nextSort, relic: nextRelic },
      window.location.search,
    );
    if (nextUrl !== window.location.pathname + window.location.search) {
      window.history.replaceState(null, "", nextUrl);
    }
  }

  function handleUpdateFilters(
    nextQuery: string,
    nextRarity: RelicRarity | "",
    nextSort: RelicSort,
  ) {
    if (nextQuery !== query) {
      setDraftQuery(nextQuery);
    }
    syncUrl(
      nextQuery,
      nextRarity,
      nextSort,
      nextRarity !== rarity || nextQuery !== query ? "" : selectedId,
    );
  }

  function handleSearchBlur() {
    if (draftQuery !== null && draftQuery.trim() === parsed.query) {
      setDraftQuery(null);
    }
  }

  function handleSelectRelic(id: string) {
    syncUrl(query, rarity, sort, id);
    if (window.matchMedia("(max-width: 1023px)").matches) {
      setMobileDialogId(id);
      dialogRef.current?.showModal();
    }
  }

  function handleReset() {
    setDraftQuery(null);
    setMobileDialogId("");
    syncUrl("", "", "popular", "");
  }

  function handleDialogClose() {
    setMobileDialogId("");
    if (window.matchMedia("(max-width: 1023px)").matches) {
      syncUrl(query, rarity, sort, "");
    }
  }

  const modalRelic =
    items.find((item) => item.id === (selectedId || mobileDialogId)) ??
    items[0];

  return (
    <>
      <RelicDirectoryView
        items={items}
        relicNames={relicNames}
        query={query}
        rarity={rarity}
        sort={sort}
        selectedId={selectedId}
        scrollTargetId={parsed.relic}
        onUpdateFilters={handleUpdateFilters}
        onSearchBlur={handleSearchBlur}
        onSelectRelic={handleSelectRelic}
        onReset={handleReset}
      />
      <Dialog
        ref={dialogRef}
        title={modalRelic?.name ?? "유물 정보"}
        onClose={handleDialogClose}
        widthClass="w-[min(94vw,520px)]"
      >
        {modalRelic && (
          <RelicDetailContent
            relic={modalRelic}
            relicNames={relicNames}
            hideTitle
          />
        )}
      </Dialog>
    </>
  );
}
