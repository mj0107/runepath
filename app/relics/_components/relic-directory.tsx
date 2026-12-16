"use client";

import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { Brand } from "@/app/_components/brand";
import { Dialog } from "@/app/_components/dialog";
import { SiteFooter } from "@/app/_components/site-footer";
import { championThumbnail } from "@/app/catalog";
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
          <div className="mt-1 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs">
            <span className={`font-semibold ${rarityTextColors[relic.rarity]}`}>
              {rarityLabels[relic.rarity]}
            </span>
            <span className="text-[#edbc64] tabular-nums">
              {relic.champions.length > 0
                ? `추천 챔피언 ${relic.champions.length}명`
                : "추천 조합 없음"}
            </span>
          </div>
          <p className="mt-2.5 text-sm leading-relaxed whitespace-pre-line text-pretty break-keep text-[#ddd9d6]">
            {relic.effect}
          </p>
        </div>
      </div>

      <div className="border-t border-[#d6ad6633] pt-4">
        <h3 className="mb-3 text-sm font-bold text-[#efc578]">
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
                        <span className="text-xs text-[#cfc7b8]">
                          {champ.region}
                        </span>
                      </div>
                      <ul className="mt-1.5 space-y-2">
                        {champ.builds.map((build, idx) => (
                          <li
                            key={`${build.title}-${idx}`}
                            className="border-t border-[#b9995c26] pt-1.5 first:border-0 first:pt-0"
                          >
                            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs">
                              <span className="font-semibold text-[#eee4d4]">
                                {build.title}
                              </span>
                              {build.count > 1 && (
                                <span className="rounded-[2px] border border-[#f0ca8088] bg-[#324c7e66] px-1.5 py-0.5 text-xs font-bold text-[#ffdc90] tabular-nums">
                                  ×{build.count}
                                </span>
                              )}
                            </div>
                            <p className="mt-0.5 text-[0.75rem] text-[#bdb7af]">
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
  onSelectRelic: (id: string) => void;
  onReset: () => void;
};

function RelicDirectoryView({
  items,
  relicNames,
  query,
  rarity,
  sort,
  selectedId,
  scrollTargetId,
  onUpdateFilters,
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

  function changeFilters(
    nextQuery: string,
    nextRarity: RelicRarity | "",
    nextSort: RelicSort,
  ) {
    onUpdateFilters(nextQuery, nextRarity, nextSort);
    listRef.current?.scrollTo(0, 0);
  }

  return (
    <div className="catalog-shell">
      <a
        href="#main"
        className="sr-only game-button px-4 py-2 text-sm text-[#fff1be] focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-50"
      >
        본문으로 건너뛰기
      </a>
      <header className="relative z-10 flex-none border-b border-[#b9995c55] bg-[#0b1420e6] shadow-[0_6px_14px_#0003]">
        <div className="catalog-width flex flex-col gap-3 py-3.5 desktop:flex-row desktop:items-center desktop:justify-between desktop:gap-5 desktop:py-4">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 desktop:shrink-0 desktop:gap-5">
            <Link
              href="/"
              className="inline-flex text-2xl desktop:text-[1.875rem]"
            >
              <Brand />
            </Link>
            <div className="flex items-center gap-2 border-s border-[#b9995c70] ps-3 desktop:ps-5">
              <h1 className="text-[0.9375rem] leading-tight font-bold text-[#efe4cd] desktop:text-lg">
                유물 도감
              </h1>
              <span
                role="status"
                className="text-sm text-[#edbc64] tabular-nums"
              >
                {filtered.length}
                <span className="sr-only">개</span>
              </span>
            </div>
            <Link
              href="/"
              className="inline-flex min-h-11 items-center rounded-[2px] border border-[#b9995c99] bg-[#131e3099] px-2.5 py-1 text-[0.8125rem] text-[#efc578] transition-[background-color,border-color] duration-150 ease-out hover:border-[#f0ca80] hover:bg-[#1e2f4db3] desktop:min-h-9 desktop:text-sm"
            >
              챔피언 목록
            </Link>
          </div>
          <div className="flex min-h-11 min-w-0 flex-wrap items-stretch gap-3 desktop:min-h-10 desktop:w-full desktop:max-w-[34rem] desktop:flex-1 desktop:flex-nowrap desktop:justify-end">
            <label className="relative flex min-w-0 flex-1 items-center desktop:max-w-sm">
              <input
                type="search"
                name="q"
                placeholder="이름·효과 검색 (예: 메아리, 약탈)"
                aria-label="유물 검색"
                value={query}
                onChange={(event) =>
                  changeFilters(event.target.value, rarity, sort)
                }
                className="min-h-11 w-full min-w-0 appearance-none rounded-[2px] border border-[#e6ac5b] bg-[#16191b30] px-3 py-2 shadow-[inset_0_2px_5px_#e89b404a,0_-1px_4px_#ea9b4555] placeholder:text-[#b8b0a0] desktop:min-h-10"
              />
              {!query && (
                <svg
                  aria-hidden="true"
                  className="pointer-events-none absolute end-3 w-4"
                  viewBox="0 0 24 24"
                >
                  <circle cx="10" cy="10" r="7" />
                  <path d="m15 15 6 7" />
                </svg>
              )}
            </label>
            <div
              role="group"
              aria-label="정렬 기준"
              className="flex shrink-0 items-stretch gap-1"
            >
              {(
                [
                  ["popular", "추천순"],
                  ["name", "가나다순"],
                ] as const
              ).map(([value, label]) => (
                <button
                  key={value}
                  type="button"
                  aria-pressed={sort === value}
                  onClick={() => changeFilters(query, rarity, value)}
                  className="inline-flex min-h-11 items-center rounded-[2px] border border-[#b9995c99] bg-[#131e3099] px-3 py-1.5 text-xs font-semibold text-[#cfc7b8] transition-[background-color,border-color,color] duration-150 ease-out hover:border-[#f0ca80] hover:bg-[#1e2f4db3] hover:text-[#efe4cd] aria-pressed:border-[#f0ca80] aria-pressed:bg-linear-to-b aria-pressed:from-[#324c7e] aria-pressed:to-[#182233] aria-pressed:text-[#ffdd8b] desktop:min-h-10 desktop:text-[0.8125rem]"
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className="border-t border-[#b9995c26] bg-[#08101a66]">
          <div className="catalog-width py-1">
            <div
              role="group"
              aria-label="유물 등급 필터"
              className="flex flex-wrap items-center gap-1.5 py-1.5"
            >
              <button
                type="button"
                aria-pressed={!rarity}
                onClick={() => changeFilters(query, "", sort)}
                className="inline-flex min-h-11 items-center gap-1.5 rounded-[2px] border border-[#b9995c99] bg-[#131e3099] px-3 py-1.5 text-xs font-semibold text-[#cfc7b8] transition-[background-color,border-color,color,box-shadow] duration-150 ease-out hover:border-[#f0ca80] hover:bg-[#1e2f4db3] hover:text-[#efe4cd] aria-pressed:border-[#f0ca80] aria-pressed:bg-linear-to-b aria-pressed:from-[#324c7e] aria-pressed:to-[#182233] aria-pressed:text-[#ffdd8b] aria-pressed:shadow-[inset_0_1px_0_#fff1be38,0_0_10px_#e6ac5b38] desktop:min-h-9 desktop:text-[0.8125rem]"
              >
                <span>전체</span>
                <span
                  className={`text-xs tabular-nums ${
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
                    className="inline-flex min-h-11 items-center gap-1.5 rounded-[2px] border border-[#b9995c99] bg-[#131e3099] px-3 py-1.5 text-xs font-semibold text-[#cfc7b8] transition-[background-color,border-color,color,box-shadow] duration-150 ease-out hover:border-[#f0ca80] hover:bg-[#1e2f4db3] hover:text-[#efe4cd] aria-pressed:border-[#f0ca80] aria-pressed:bg-linear-to-b aria-pressed:from-[#324c7e] aria-pressed:to-[#182233] aria-pressed:text-[#ffdd8b] aria-pressed:shadow-[inset_0_1px_0_#fff1be38,0_0_10px_#e6ac5b38] desktop:min-h-9 desktop:text-[0.8125rem]"
                  >
                    <span className={selected ? "" : rarityTextColors[key]}>
                      {rarityLabels[key]}
                    </span>
                    <span
                      className={`text-xs tabular-nums ${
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
        </div>
      </header>

      <div ref={listRef} className="catalog-scroll">
        <main
          id="main"
          className="catalog-width grid shrink-0 grid-cols-1 items-start gap-6 py-4 lg:grid-cols-[minmax(0,1fr)_380px] xl:grid-cols-[minmax(0,1fr)_420px] desktop:py-6"
        >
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
                            className={`shrink-0 text-xs font-semibold tabular-nums ${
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
                          className={`mt-0.5 block text-xs font-semibold ${rarityTextColors[item.rarity]}`}
                        >
                          {rarityLabels[item.rarity]}
                        </span>
                        <span className="mt-1.5 line-clamp-2 block text-xs leading-relaxed whitespace-pre-line text-pretty break-keep text-[#ccc9ca]">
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
            <div className="thin-scrollbar max-h-[calc(100dvh-11.5rem)] overflow-y-auto overscroll-contain rounded-[2px] border border-[#b9995c77] bg-[#0e1726ee] p-5 shadow-[0_8px_28px_#0005]">
              <RelicDetailContent
                relic={activeRelic}
                relicNames={relicNames}
              />
            </div>
          )}
        </aside>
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
  const searchKey = searchParams.toString();
  const parsed = parseRelicParams(searchParams, validIds);
  const [prevSearchKey, setPrevSearchKey] = useState(searchKey);
  const [query, setQuery] = useState(parsed.query);
  const [rarity, setRarity] = useState<RelicRarity | "">(parsed.rarity);
  const [sort, setSort] = useState<RelicSort>(parsed.sort);
  const [selectedId, setSelectedId] = useState(
    parsed.relic || items[0]?.id || "",
  );
  const dialogRef = useRef<HTMLDialogElement>(null);

  if (searchKey !== prevSearchKey) {
    setPrevSearchKey(searchKey);
    const liveKey =
      typeof window === "undefined"
        ? searchKey
        : new URLSearchParams(window.location.search).toString();
    if (liveKey === searchKey) {
      if (parsed.query !== query.trim()) {
        setQuery(parsed.query);
      }
      setRarity(parsed.rarity);
      setSort(parsed.sort);
      setSelectedId(parsed.relic || items[0]?.id || "");
    }
  }

  useEffect(() => {
    function handlePopState() {
      const next = parseRelicParams(
        new URLSearchParams(window.location.search),
        validIds,
      );
      setQuery(next.query);
      setRarity(next.rarity);
      setSort(next.sort);
      setSelectedId(next.relic || items[0]?.id || "");
    }
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, [items, validIds]);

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
    setQuery(nextQuery);
    setRarity(nextRarity);
    setSort(nextSort);
    const hasExplicitRelic = new URLSearchParams(window.location.search).has(
      "relic",
    );
    syncUrl(
      nextQuery,
      nextRarity,
      nextSort,
      hasExplicitRelic ? selectedId : "",
    );
  }

  function handleSelectRelic(id: string) {
    setSelectedId(id);
    syncUrl(query, rarity, sort, id);
    if (window.matchMedia("(max-width: 1023px)").matches) {
      dialogRef.current?.showModal();
    }
  }

  function handleReset() {
    setQuery("");
    setRarity("");
    setSort("popular");
    setSelectedId(items[0]?.id ?? "");
    syncUrl("", "", "popular", "");
  }

  function handleDialogClose() {
    if (window.matchMedia("(max-width: 1023px)").matches) {
      syncUrl(query, rarity, sort, "");
    }
  }

  const modalRelic = items.find((item) => item.id === selectedId) ?? items[0];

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
