"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { usePathname, useSearchParams } from "next/navigation";
import Image from "next/image";
import { BookOpen, Compass, Filter, Globe, RotateCcw, X } from "lucide-react";
import { SiteHeader } from "@/app/_components/site-header";
import { SiteFooter } from "@/app/_components/site-footer";
import { useUi } from "@/app/_components/locale";
import { regionLogo } from "@/app/catalog";
import {
  CURRENCY_FILTERS,
  MAP_REGIONS,
  REGION_LABELS,
  WORLD_ADVENTURES,
  defaultAdventureFilter,
  filterAdventures,
  getChampionFragmentName,
  summarizeCampaignProgress,
  summarizeRegion,
  type AdventureFilterState,
  type CurrencyFilterId,
  type MapRegionId,
  type RegionCode,
} from "@/content/adventures";
import { CampaignSelector } from "./campaign-selector";
import { MapFilters } from "./map-filters";
import { RewardPanel, WORLDMAP_RETURN_QUERY_KEY } from "./reward-panel";
import { useAdventureProgress } from "./progress";
import styles from "./world-map.module.css";

const regionByHash = new Map(MAP_REGIONS.map((region) => [`#${region.hash}`, region]));
const validCurrencies = new Set(CURRENCY_FILTERS.map((item) => item.id));
const validRegions = new Set(Object.keys(REGION_LABELS) as RegionCode[]);
const origin = { x: 0, y: 0 };
const enPlurals = new Intl.PluralRules("en-US");

function enCount(count: number, one: string, other: string): string {
  return `${count} ${enPlurals.select(count) === "one" ? one : other}`;
}

function getRegionHash(): string {
  if (typeof window === "undefined") return "";
  return regionByHash.has(window.location.hash.toLowerCase())
    ? window.location.hash.toLowerCase()
    : "";
}

const emptyHash = () => "";

function subscribeHash(change: () => void) {
  window.addEventListener("hashchange", change);
  return () => window.removeEventListener("hashchange", change);
}

function parseFilterParams(params: URLSearchParams): AdventureFilterState {
  const rawCampaign = params.get("campaign");
  const campaign: AdventureFilterState["campaign"] =
    rawCampaign === "world" ||
    rawCampaign === "nightmare" ||
    rawCampaign === "champion"
      ? rawCampaign
      : "all";

  const rawCurrency = params.get("currency") ?? "";
  const currency: CurrencyFilterId | "" = validCurrencies.has(
    rawCurrency as CurrencyFilterId,
  )
    ? (rawCurrency as CurrencyFilterId)
    : "";

  const rawRewardRegion = params.get("rewardRegion") ?? "";
  const rewardRegion: RegionCode | "" = validRegions.has(
    rawRewardRegion as RegionCode,
  )
    ? (rawRewardRegion as RegionCode)
    : "";

  const rawUnclaimed = params.get("unclaimed");
  const unclaimedOnly = rawUnclaimed === "1" || rawUnclaimed === "true";
  const champion = (params.get("champion") ?? "").trim();

  return { campaign, currency, rewardRegion, champion, unclaimedOnly };
}

function buildFilterSearch(filter: AdventureFilterState): string {
  const params = new URLSearchParams();
  if (filter.campaign !== "all") params.set("campaign", filter.campaign);
  if (filter.currency) params.set("currency", filter.currency);
  if (filter.rewardRegion) params.set("rewardRegion", filter.rewardRegion);
  if (filter.champion) params.set("champion", filter.champion);
  if (filter.unclaimedOnly) params.set("unclaimed", "1");
  const qs = params.toString();
  return qs ? `?${qs}` : "";
}

// 지도 경계 밖으로 움직인 거리는 다음 드래그에 더하지 않는다.
function pan(value: number, delta: number, min: number, max: number) {
  if (min > max) return 0;
  const clamp = (n: number) => Math.max(min, Math.min(n, max));
  return clamp(clamp(value) + delta);
}

function cameraAxis(
  anchor: number,
  zoom: number,
  offset: number,
  unit: "cqw" | "cqh",
) {
  const start = -anchor - (100 - anchor) * zoom;
  const end = anchor * (zoom - 1);
  return `clamp(calc(${start}% + 50${unit}), calc(${-anchor}% + ${offset}px), calc(${end}% - 50${unit}))`;
}

export default function WorldMap() {
  const { en, t } = useUi();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const progress = useAdventureProgress();

  const activeHash = useSyncExternalStore(subscribeHash, getRegionHash, emptyHash);
  const focusedRegion = activeHash ? regionByHash.get(activeHash) ?? null : null;
  const focused = Boolean(focusedRegion);

  const searchString = searchParams.toString();
  const adventureParam = searchParams.get("adventure");
  const filter = useMemo(
    () => parseFilterParams(new URLSearchParams(searchString)),
    [searchString],
  );
  const [selectedAdventureId, setSelectedAdventureId] = useState<string | null>(
    () => adventureParam,
  );
  const [prevAdventureParam, setPrevAdventureParam] = useState<string | null>(
    adventureParam,
  );
  if (adventureParam !== prevAdventureParam) {
    setPrevAdventureParam(adventureParam);
    if (adventureParam) setSelectedAdventureId(adventureParam);
  }
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [campaignOpen, setCampaignOpen] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [offset, setOffset] = useState(origin);
  const drag = useRef<{ x: number; y: number; id: number } | null>(null);
  const terrain = useRef<HTMLDivElement>(null);
  const hudRef = useRef<HTMLDivElement>(null);
  const [hudHeight, setHudHeight] = useState(0);
  const bossRefs = useRef<Map<string, HTMLButtonElement>>(new Map());
  const regionRefs = useRef<Map<MapRegionId, HTMLAnchorElement>>(new Map());
  const backButtonRef = useRef<HTMLAnchorElement>(null);
  const campaignTriggerRef = useRef<HTMLButtonElement>(null);
  const filterTriggerRef = useRef<HTMLButtonElement>(null);
  const lastTriggerRef = useRef<string | null>(null);
  const pendingFocusRegionRef = useRef<MapRegionId | null>(null);
  const pendingRestoreFocusRef = useRef<
    "campaignTrigger" | "drawerTrigger" | "back" | { bossId: string } | null
  >(null);

  // 조이 상세에서 /adventures#targon 링크로 복귀했을 때 직전 필터 쿼리를 1회 복원한다.
  useEffect(() => {
    if (typeof window === "undefined" || searchString) return;
    let saved = "";
    try {
      saved = window.sessionStorage.getItem(WORLDMAP_RETURN_QUERY_KEY) ?? "";
      if (saved) window.sessionStorage.removeItem(WORLDMAP_RETURN_QUERY_KEY);
    } catch {
      saved = "";
    }
    if (!saved || window.location.hash.toLowerCase() !== "#targon") return;
    const restored = parseFilterParams(new URLSearchParams(saved));
    const restoredSearch = buildFilterSearch(restored);
    if (restoredSearch) {
      window.history.replaceState(
        null,
        "",
        `${pathname}${restoredSearch}${window.location.hash}`,
      );
    }
  }, [pathname, searchString]);

  const stripAdventureParam = useCallback(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    if (!params.has("adventure")) return;
    params.delete("adventure");
    const qs = params.toString();
    window.history.replaceState(
      null,
      "",
      `${pathname}${qs ? `?${qs}` : ""}${window.location.hash}`,
    );
  }, [pathname]);

  useEffect(() => {
    if (!adventureParam || typeof window === "undefined") return;
    const targetAdv = WORLD_ADVENTURES.find((adv) => adv.id === adventureParam);
    if (!targetAdv) return;
    const expectedHash = `#${targetAdv.mapRegion.toLowerCase()}`;
    if (window.location.hash.toLowerCase() !== expectedHash) {
      window.location.hash = expectedHash;
    }
  }, [adventureParam]);

  const updateFilter = useCallback(
    (patch: Partial<AdventureFilterState>) => {
      if (typeof window === "undefined") return;
      const current = parseFilterParams(
        new URLSearchParams(window.location.search),
      );
      const next: AdventureFilterState = { ...current, ...patch };
      const qs = buildFilterSearch(next);
      window.history.replaceState(
        null,
        "",
        `${pathname}${qs}${window.location.hash}`,
      );
    },
    [pathname],
  );

  const resetFilters = useCallback(() => {
    if (typeof window === "undefined") return;
    const current = parseFilterParams(
      new URLSearchParams(window.location.search),
    );
    const next: AdventureFilterState = {
      ...defaultAdventureFilter,
      campaign: current.campaign,
    };
    const qs = buildFilterSearch(next);
    window.history.replaceState(null, "", `${pathname}${qs}${window.location.hash}`);
  }, [pathname]);

  const campaignAdventures = useMemo(
    () =>
      filter.campaign === "all"
        ? WORLD_ADVENTURES
        : WORLD_ADVENTURES.filter((adv) => adv.campaign === filter.campaign),
    [filter.campaign],
  );

  const campaignRegions = useMemo(() => {
    if (filter.campaign === "all") return MAP_REGIONS;
    const ids = new Set(campaignAdventures.map((adv) => adv.mapRegion));
    return MAP_REGIONS.filter((region) => ids.has(region.id));
  }, [filter.campaign, campaignAdventures]);

  const worldCampaignSummary = useMemo(
    () => summarizeCampaignProgress(WORLD_ADVENTURES, "world", progress.claimed),
    [progress.claimed],
  );

  const nightmareCampaignSummary = useMemo(
    () => summarizeCampaignProgress(WORLD_ADVENTURES, "nightmare", progress.claimed),
    [progress.claimed],
  );

  const championCampaignSummary = useMemo(
    () => summarizeCampaignProgress(WORLD_ADVENTURES, "champion", progress.claimed),
    [progress.claimed],
  );

  const filteredResults = useMemo(
    () => filterAdventures(WORLD_ADVENTURES, filter, progress.claimed),
    [filter, progress.claimed],
  );

  const regionSummaries = useMemo(
    () =>
      new Map(
        MAP_REGIONS.map((region) => [
          region.id,
          summarizeRegion(region.id, filteredResults, filter),
        ]),
      ),
    [filteredResults, filter],
  );

  const totalRemainingSteps = useMemo(
    () =>
      filteredResults.reduce(
        (sum, entry) => sum + entry.unclaimedMatchedSteps.length,
        0,
      ),
    [filteredResults],
  );

  const focusedAdventures = useMemo(
    () =>
      focusedRegion
        ? filteredResults.filter(
            (entry) => entry.adventure.mapRegion === focusedRegion.id,
          )
        : [],
    [filteredResults, focusedRegion],
  );

  // 완료 숨김 중 마지막 보상을 체크해도 보상 패널이 갑자기 닫히지 않도록 전체 목록에서 조회한다.
  const selectedAdventure = useMemo(() => {
    if (!focusedRegion || !selectedAdventureId) return null;
    const found =
      WORLD_ADVENTURES.find((adv) => adv.id === selectedAdventureId) ?? null;
    return found && found.mapRegion === focusedRegion.id ? found : null;
  }, [focusedRegion, selectedAdventureId]);

  useLayoutEffect(() => {
    if (!selectedAdventure) return;
    const button = bossRefs.current.get(selectedAdventure.id);
    const list = button?.parentElement;
    if (!button || !list) return;

    // 패널이 열리거나 창 크기가 바뀌어 줄이 바뀌어도 선택 표시를 유지한다.
    const revealSelection = () => {
      if (!window.matchMedia("(min-width: 768px)").matches) return;
      const top = button.offsetTop - 8;
      const bottom = button.offsetTop + button.offsetHeight + 8;
      if (top < list.scrollTop) list.scrollTo({ top });
      else if (bottom > list.scrollTop + list.clientHeight)
        list.scrollTo({ top: bottom - list.clientHeight });
    };
    revealSelection();
    const observer = new ResizeObserver(revealSelection);
    observer.observe(list);
    return () => observer.disconnect();
  }, [selectedAdventure]);

  const closePanel = useCallback(() => {
    const triggerId = lastTriggerRef.current ?? selectedAdventureId;
    pendingRestoreFocusRef.current = triggerId ? { bossId: triggerId } : "back";
    setSelectedAdventureId(null);
    stripAdventureParam();
  }, [selectedAdventureId, stripAdventureParam]);

  const openDrawer = useCallback(() => {
    setSelectedAdventureId(null);
    setDrawerOpen(true);
  }, []);

  const closeDrawer = useCallback(() => {
    pendingRestoreFocusRef.current = "drawerTrigger";
    setDrawerOpen(false);
  }, []);

  const openCampaignSelector = useCallback(() => {
    setDrawerOpen(false);
    setSelectedAdventureId(null);
    setCampaignOpen(true);
  }, []);

  const closeCampaignSelector = useCallback(() => {
    pendingRestoreFocusRef.current = "campaignTrigger";
    setCampaignOpen(false);
  }, []);

  const selectCampaign = useCallback(
    (nextCampaign: AdventureFilterState["campaign"]) => {
      if (typeof window === "undefined") return;
      const current = parseFilterParams(
        new URLSearchParams(window.location.search),
      );
      const next: AdventureFilterState = { ...current, campaign: nextCampaign };
      const qs = buildFilterSearch(next);
      window.history.replaceState(null, "", `${pathname}${qs}`);
      window.dispatchEvent(new Event("hashchange"));
      setOffset(origin);
      setZoom(1);
      setSelectedAdventureId(null);
      setDrawerOpen(false);
      pendingRestoreFocusRef.current = "campaignTrigger";
      setCampaignOpen(false);
    },
    [pathname],
  );

  const resetCamera = useCallback(() => {
    pendingRestoreFocusRef.current = null;
    setOffset(origin);
    setZoom(1);
    setCampaignOpen(false);
    setDrawerOpen(false);
    setSelectedAdventureId(null);
    stripAdventureParam();
  }, [stripAdventureParam]);

  // 자식 모달/드로어/패널의 inert cleanup 이후에 포커스를 복원해 BODY 유실을 방지한다.
  useEffect(() => {
    if (campaignOpen || drawerOpen || selectedAdventure) return;
    const target = pendingRestoreFocusRef.current;
    if (!target) return;
    if (target === "back") {
      if (!backButtonRef.current) return;
      pendingRestoreFocusRef.current = null;
      backButtonRef.current.focus({ preventScroll: true });
      return;
    }
    pendingRestoreFocusRef.current = null;
    if (target === "campaignTrigger") {
      campaignTriggerRef.current?.focus({ preventScroll: true });
      return;
    }
    if (target === "drawerTrigger") {
      filterTriggerRef.current?.focus({ preventScroll: true });
      return;
    }
    const boss = bossRefs.current.get(target.bossId);
    if (boss) boss.focus({ preventScroll: true });
    else backButtonRef.current?.focus({ preventScroll: true });
  }, [campaignOpen, drawerOpen, selectedAdventure, focusedRegion]);

  const exitRegion = useCallback(
    (regionId: MapRegionId) => {
      pendingFocusRegionRef.current = regionId;
      resetCamera();
      window.location.hash = "world";
    },
    [resetCamera],
  );

  useEffect(() => {
    if (focused || !pendingFocusRegionRef.current) return;
    const regionId = pendingFocusRegionRef.current;
    pendingFocusRegionRef.current = null;
    regionRefs.current.get(regionId)?.focus({ preventScroll: true });
  }, [focused]);

  const openRegion = useCallback(
    (regionId: MapRegionId) => {
      const target = MAP_REGIONS.find((region) => region.id === regionId);
      if (!target) return;
      pendingRestoreFocusRef.current = "back";
      setDrawerOpen(false);
      setSelectedAdventureId(null);
      stripAdventureParam();
      if (window.location.hash.toLowerCase() !== `#${target.hash}`) {
        window.location.hash = target.hash;
      }
    },
    [stripAdventureParam],
  );

  const openAdventureFromFilter = useCallback(
    (regionId: MapRegionId, adventureId: string) => {
      const target = MAP_REGIONS.find((region) => region.id === regionId);
      if (!target) return;
      setDrawerOpen(false);
      lastTriggerRef.current = adventureId;
      setSelectedAdventureId(adventureId);
      stripAdventureParam();
      if (window.location.hash.toLowerCase() !== `#${target.hash}`) {
        window.location.hash = target.hash;
      }
    },
    [stripAdventureParam],
  );

  useEffect(() => {
    if (!focusedRegion && !drawerOpen && !campaignOpen) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape" || event.defaultPrevented) return;
      if (campaignOpen) {
        event.preventDefault();
        closeCampaignSelector();
        return;
      }
      if (drawerOpen) {
        event.preventDefault();
        closeDrawer();
        return;
      }
      if (selectedAdventure) {
        event.preventDefault();
        closePanel();
        return;
      }
      if (focusedRegion) {
        exitRegion(focusedRegion.id);
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [
    focusedRegion,
    drawerOpen,
    campaignOpen,
    selectedAdventure,
    closeCampaignSelector,
    closeDrawer,
    closePanel,
    exitRegion,
  ]);

  // 캠페인 선택은 필터와 별도 축으로 다룬다.
  const activeFilterCount = [
    Boolean(filter.currency),
    Boolean(filter.rewardRegion),
    Boolean(filter.champion),
    filter.unclaimedOnly,
  ].filter(Boolean).length;
  const hasActiveFilter = activeFilterCount > 0;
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

  useEffect(() => {
    const el = hudRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver((entries) => {
      const next = Math.ceil(entries[0]?.contentRect.height ?? 0);
      setHudHeight((prev) => (prev === next ? prev : next));
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const scale = focusedRegion ? focusedRegion.zoomScale : zoom;
  // 9개 지역 핀 범위(x 33%~88%, y 34%~69%)를 HUD와 우측 컨트롤에서 띄워 중앙 정렬한다.
  const anchorX = focusedRegion ? focusedRegion.coords.x : 56.5;
  const anchorY = focusedRegion ? focusedRegion.coords.y : 49;
  const campaignTitle =
    filter.campaign === "nightmare"
      ? en
        ? "Nightmare"
        : "악몽"
      : filter.campaign === "champion"
        ? en
          ? "Champion Campaigns"
          : "챔피언 캠페인"
        : filter.campaign === "world"
          ? en
            ? "World Adventures"
            : "세계 모험"
          : en
            ? "All campaigns"
            : "전체 캠페인";

  return (
    <div className="catalog-shell @container/adventure">
      <a
        href="#main"
        className="sr-only game-button px-4 py-2 focus:not-sr-only focus:fixed focus:top-4 focus:start-4 focus:z-50"
      >
        {t("skip")}
      </a>
      <SiteHeader active="adventures" onReset={resetCamera} />

      <div className={styles.mapStage}>
      <main
        id="main"
        className={styles.world}
        style={
          hudHeight > 0
            ? ({ "--hud-h": `${hudHeight}px` } as React.CSSProperties)
            : undefined
        }
        data-focused={focused}
        data-region={focusedRegion?.hash ?? ""}
        data-campaign={filter.campaign}
        data-has-filter={hasActiveFilter}
        data-drawer-open={drawerOpen}
        data-panel-open={Boolean(selectedAdventure)}
      >
        <div
          className={styles.viewport}
          data-zoomed={zoom > 1}
          onPointerDown={(event) => {
            if (
              focused ||
              event.button !== 0 ||
              (event.target as Element).closest("a,button")
            ) {
              return;
            }
            event.currentTarget.dataset.dragging = "true";
            drag.current = {
              x: event.clientX,
              y: event.clientY,
              id: event.pointerId,
            };
            event.currentTarget.setPointerCapture(event.pointerId);
          }}
          onPointerMove={(event) => {
            const start = drag.current;
            if (start?.id !== event.pointerId || !terrain.current) return;
            const { width, height } =
              event.currentTarget.parentElement!.getBoundingClientRect();
            const size = terrain.current.offsetWidth * zoom;
            const dx = event.clientX - start.x;
            const dy = event.clientY - start.y;
            start.x = event.clientX;
            start.y = event.clientY;
            setOffset((previous) => ({
              x: pan(
                previous.x,
                dx,
                width / 2 - size * (1 - anchorX / 100),
                size * (anchorX / 100) - width / 2,
              ),
              y: pan(
                previous.y,
                dy,
                height / 2 - size * (1 - anchorY / 100),
                size * (anchorY / 100) - height / 2,
              ),
            }));
          }}
          onLostPointerCapture={(event) => {
            delete event.currentTarget.dataset.dragging;
            drag.current = null;
          }}
        >
          <div
            ref={terrain}
            className={styles.terrain}
            style={{
              translate: focusedRegion
                ? `${-focusedRegion.coords.x}% ${-focusedRegion.coords.y}%`
                : `${cameraAxis(anchorX, zoom, offset.x, "cqw")} ${cameraAxis(anchorY, zoom, offset.y, "cqh")}`,
            }}
          >
            <div
              className={styles.land}
              style={{
                scale,
                transformOrigin: `${anchorX}% ${anchorY}%`,
              }}
            >
              <div className={styles.aura} />
            </div>
            <div
              className={styles.mist}
              style={{
                scale: Math.min(scale, 2),
                transformOrigin: `${anchorX}% ${anchorY}%`,
              }}
              aria-hidden="true"
            />

            {!focused &&
              campaignRegions.map((region) => {
                const summary = regionSummaries.get(region.id)!;
                const empty = summary.adventureCount === 0;
                const label = en ? region.en : region.ko;
                return (
                  <a
                    key={region.id}
                    href={`#${region.hash}`}
                    ref={(el) => {
                      if (el) regionRefs.current.set(region.id, el);
                      else regionRefs.current.delete(region.id);
                    }}
                    data-empty={empty}
                    data-complete={summary.isComplete}
                    data-zoe={summary.hasZoe}
                    style={{
                      left: `${region.coords.x}%`,
                      top: `${region.coords.y}%`,
                    }}
                    className={styles.region}
                    onFocus={(event) => {
                      if (event.currentTarget.matches(":focus-visible")) {
                        setOffset(origin);
                      }
                    }}
                    aria-label={
                      en
                        ? `${label}: ${enCount(summary.adventureCount, "adventure", "adventures")}, ${enCount(summary.remainingSteps, "reward", "rewards")} left${summary.hasZoe ? ", includes Zoe guide" : ""}`
                        : `${label}: 모험 ${summary.adventureCount}개, 남은 보상 ${summary.remainingSteps}개${summary.hasZoe ? ", 조이 공략 포함" : ""}`
                    }
                  >
                    <span className={styles.crest}>
                      <Image
                        unoptimized
                        width={56}
                        height={56}
                        src={regionLogo(region.id)}
                        alt=""
                      />
                    </span>
                    <span className={styles.caption}>
                      <span className={styles.regionLabel}>
                        <strong>{label}</strong>
                        <span className={styles.regionMeta}>
                          {empty
                            ? en
                              ? "0 matches"
                              : "0개"
                            : summary.isComplete
                              ? en
                                ? "Cleared"
                                : "완료"
                              : en
                                ? `${summary.adventureCount} adv / ${summary.remainingSteps} left`
                                : `모험 ${summary.adventureCount}개 / 남음 ${summary.remainingSteps}개`}
                          {summary.hasZoe && (
                            <span className={styles.badgeGuide}>
                              {en ? "Guide" : "공략"}
                            </span>
                          )}
                        </span>
                        {summary.rewardIcons.length > 0 && (
                          <span className={styles.rewardDots} aria-hidden="true">
                            {summary.rewardIcons.map((item) => (
                              <Image
                                key={item.id}
                                src={item.icon}
                                alt=""
                                width={14}
                                height={14}
                                unoptimized
                              />
                            ))}
                          </span>
                        )}
                      </span>
                    </span>
                  </a>
                );
              })}
          </div>

          {focusedRegion && (
            <div className={styles.summit}>
              {focusedRegion.id === "Targon" && (
                <div className={styles.mountain} aria-hidden="true" />
              )}
              {focusedAdventures.length === 0 ? (
                <div className={styles.emptyRegion}>
                  <p className="text-sm font-semibold text-parchment">
                    {hasActiveFilter
                      ? en
                        ? "No adventures in this region match the current filters."
                        : "현재 필터 조건에 맞는 모험이 이 지역에 없습니다."
                      : en
                        ? "No adventures from this campaign are in this region."
                        : "선택한 캠페인에는 이 지역의 모험이 없습니다."}
                  </p>
                  <div className="mt-3 flex flex-wrap justify-center gap-2">
                    {filter.unclaimedOnly && (
                      <button
                        type="button"
                        onClick={() => updateFilter({ unclaimedOnly: false })}
                        className="min-h-10 rounded-[2px] border border-highlight bg-[#1f324d] px-3 text-xs font-semibold text-title hover:bg-[#2a4265]"
                      >
                        {en ? "Show completed" : "완료한 모험 포함"}
                      </button>
                    )}
                    {hasActiveFilter && (
                      <button
                        type="button"
                        onClick={resetFilters}
                        className="min-h-10 rounded-[2px] border border-ornament/70 bg-[#131e30] px-3 text-xs font-semibold text-parchment hover:border-highlight"
                      >
                        {en ? "Reset filters" : "필터 초기화"}
                      </button>
                    )}
                    {filter.campaign !== "all" && (
                      <button
                        type="button"
                        onClick={() => selectCampaign("all")}
                        className="min-h-10 rounded-[2px] border border-edge bg-[#101a2a] px-3 text-xs font-semibold text-accent hover:border-highlight hover:text-title"
                      >
                        {en ? "View all" : "전체 보기"}
                      </button>
                    )}
                  </div>
                </div>
              ) : (
                <div className={styles.bossCluster}>
                  {focusedAdventures.map((entry) => {
                    const { adventure } = entry;
                    const isZoe = adventure.guideSlug === "zoe";
                    const isSelected = selectedAdventureId === adventure.id;
                    const isNightmare = adventure.campaign === "nightmare";
                    return (
                      <button
                        key={adventure.id}
                        type="button"
                        ref={(el) => {
                          if (el) bossRefs.current.set(adventure.id, el);
                          else bossRefs.current.delete(adventure.id);
                        }}
                        data-zoe={isZoe}
                        data-nightmare={isNightmare}
                        data-selected={isSelected}
                        aria-pressed={isSelected}
                        onClick={() => {
                          setDrawerOpen(false);
                          lastTriggerRef.current = adventure.id;
                          setSelectedAdventureId(adventure.id);
                          stripAdventureParam();
                        }}
                        className={styles.boss}
                      >
                        <span className={styles.pin}>
                          {isSelected && (
                            <span aria-hidden="true" className={styles.selectedLabel}>
                              {en ? "Selected" : "선택됨"}
                            </span>
                          )}
                          <Image
                            src={adventure.boss.portrait}
                            alt=""
                            width={90}
                            height={90}
                            unoptimized
                          />
                          <span className={styles.rank}>
                            <span className="sr-only">
                              {en ? "Stars" : "별 등급"}
                            </span>
                            {adventure.stars}
                          </span>
                        </span>
                        <span className={styles.bossCard}>
                          <strong>
                            {en ? adventure.boss.en : adventure.boss.ko}
                          </strong>
                          <span className={styles.bossNameSub}>
                            {en ? adventure.name.en : adventure.name.ko}
                          </span>
                          <span className={styles.bossBadges}>
                            {isZoe && (
                              <span className={styles.badgeGuide}>
                                {en ? "Guide" : "공략"}
                              </span>
                            )}
                            {isNightmare && (
                              <span className={styles.badgeNightmare}>
                                {en ? "Nightmare" : "악몽"}
                              </span>
                            )}
                            {adventure.campaign === "champion" &&
                              adventure.requiredChampion && (
                                <span className={styles.badgeChampion}>
                                  {en
                                    ? `${adventure.requiredChampion.en} ${adventure.requiredChampion.stars}★`
                                    : `${adventure.requiredChampion.ko} ${adventure.requiredChampion.stars}성`}
                                </span>
                              )}
                            {entry.isComplete ? (
                              <span className={styles.badgeDone}>
                                {en ? "Cleared" : "완료"}
                              </span>
                            ) : (
                              <span className={styles.badgeProgress}>
                                {adventure.variableSlots
                                  ? `${entry.claimedSteps}+`
                                  : `${entry.claimedSteps}/${entry.totalSteps}`}
                                <span className="sr-only">
                                  {en ? " claimed" : " 획득"}
                                </span>
                              </span>
                            )}
                          </span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>

        <div ref={hudRef} className={styles.topLeftHud}>
          <div className={styles.heading}>
            {focusedRegion && (
              <a
                ref={backButtonRef}
                href="#world"
                aria-label={en ? "Back to world map" : "월드맵으로 돌아가기"}
                onClick={(event) => {
                  event.preventDefault();
                  exitRegion(focusedRegion.id);
                }}
              >
                <Image
                  src="/lor/maps/worldmaphud_backbutton_icon.webp"
                  alt=""
                  width={18}
                  height={22}
                  unoptimized
                />
              </a>
            )}
            <button
              ref={campaignTriggerRef}
              type="button"
              aria-haspopup="dialog"
              aria-expanded={campaignOpen}
              aria-controls={campaignOpen ? "worldmap-campaign-dialog" : undefined}
              aria-label={
                en
                  ? `Choose campaign (current: ${campaignTitle})`
                  : `캠페인 선택 (현재: ${campaignTitle})`
              }
              onClick={openCampaignSelector}
              className={styles.campaignButton}
            >
              {filter.campaign === "nightmare" ? (
                <Image
                  src="/lor/maps/maplayericon_hard.webp"
                  alt=""
                  width={28}
                  height={28}
                  unoptimized
                />
              ) : filter.campaign === "champion" ? (
                <BookOpen aria-hidden="true" className="size-6 text-[#ffdd8b]" />
              ) : filter.campaign === "world" ? (
                <Compass aria-hidden="true" className="size-6 text-[#9fe8ff]" />
              ) : (
                <Globe aria-hidden="true" className="size-6 text-[#9fe8ff]" />
              )}
            </button>
            <div>
              <span>{campaignTitle}</span>
              <h1>
                {focusedRegion
                  ? en
                    ? focusedRegion.en
                    : focusedRegion.ko
                  : en
                    ? "World map"
                    : "월드맵"}
              </h1>
            </div>
          </div>

          <div
            role="group"
            aria-label={en ? "Map filters" : "지도 필터"}
            className={styles.hudActions}
          >
            <button
              ref={filterTriggerRef}
              type="button"
              aria-expanded={drawerOpen}
              aria-controls={drawerOpen ? "worldmap-filter-drawer" : undefined}
              onClick={() => (drawerOpen ? closeDrawer() : openDrawer())}
              className={`${styles.filterButton} inline-flex min-h-10 items-center gap-1.5 rounded-[4px] border border-edge bg-[#0d1623]/92 px-3 text-[0.8125rem] font-semibold text-parchment shadow-[0_4px_12px_#0008] backdrop-blur-sm transition-colors hover:border-highlight hover:text-title`}
            >
              <Filter aria-hidden="true" className="size-3.5 shrink-0 text-accent" />
              <span>
                {en ? "Filter" : "필터"}
                <span className={styles.compactHide}>
                  {en ? "s & list" : " / 목록"}
                </span>
              </span>
              <span className={`${styles.compactHide} text-xs text-muted tabular-nums`}>
                {filteredResults.length}/{campaignAdventures.length}
              </span>
              {activeFilterCount > 0 && (
                <span className="rounded-full bg-accent px-1.5 text-xs font-bold text-[#101824] tabular-nums">
                  {activeFilterCount}
                </span>
              )}
            </button>

            {activeCurrencyMeta && (
              <button
                type="button"
                onClick={() => updateFilter({ currency: "" })}
                aria-label={
                  en
                    ? `${activeCurrencyMeta.en}, clear filter`
                    : `${activeCurrencyMeta.ko} 필터 해제`
                }
                className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-ornament/70 bg-[#142235]/92 px-2.5 text-xs font-semibold text-accent shadow-[0_4px_12px_#0008] backdrop-blur-sm transition-colors hover:border-highlight hover:text-title"
              >
                <Image
                  src={activeCurrencyMeta.icon}
                  alt=""
                  width={15}
                  height={15}
                  unoptimized
                  className="size-[15px] shrink-0 object-contain"
                />
                <span>{en ? activeCurrencyMeta.en : activeCurrencyMeta.ko}</span>
                <X aria-hidden="true" className="size-3.5" />
              </button>
            )}

            {filter.rewardRegion && (
              <button
                type="button"
                onClick={() => updateFilter({ rewardRegion: "" })}
                aria-label={
                  en
                    ? `${REGION_LABELS[filter.rewardRegion].en}, clear filter`
                    : `${REGION_LABELS[filter.rewardRegion].ko} 필터 해제`
                }
                className="inline-flex min-h-9 items-center gap-1 rounded-full border border-ornament/70 bg-[#142235]/92 px-2.5 text-xs font-semibold text-parchment shadow-[0_4px_12px_#0008] backdrop-blur-sm transition-colors hover:border-highlight hover:text-title"
              >
                <span>
                  {en
                    ? REGION_LABELS[filter.rewardRegion].en
                    : REGION_LABELS[filter.rewardRegion].ko}
                </span>
                <X aria-hidden="true" className="size-3.5" />
              </button>
            )}

            {filter.champion && (
              <button
                type="button"
                onClick={() => updateFilter({ champion: "" })}
                aria-label={
                  en
                    ? `Champion: ${championLabel}, clear filter`
                    : `전용 파편: ${championLabel} 필터 해제`
                }
                className="inline-flex min-h-9 items-center gap-1 rounded-full border border-highlight/70 bg-[#2b2416]/92 px-2.5 text-xs font-semibold text-title shadow-[0_4px_12px_#0008] backdrop-blur-sm transition-colors hover:bg-[#3b301c]"
              >
                <span>
                  {en
                    ? `Champion: ${championLabel}`
                    : `전용 파편: ${championLabel}`}
                </span>
                <X aria-hidden="true" className="size-3.5" />
              </button>
            )}

            {filter.unclaimedOnly && (
              <button
                type="button"
                onClick={() => updateFilter({ unclaimedOnly: false })}
                aria-label={
                  en ? "Unclaimed only, clear filter" : "미획득만 필터 해제"
                }
                className="inline-flex min-h-9 items-center gap-1 rounded-full border border-ornament/70 bg-[#142235]/92 px-2.5 text-xs font-semibold text-parchment shadow-[0_4px_12px_#0008] backdrop-blur-sm transition-colors hover:border-highlight hover:text-title"
              >
                <span>{en ? "Unclaimed only" : "미획득만"}</span>
                <X aria-hidden="true" className="size-3.5" />
              </button>
            )}

            {hasActiveFilter && (
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex min-h-9 items-center gap-1 rounded-[4px] border border-edge bg-[#0d1623]/92 px-2.5 text-xs font-semibold text-accent shadow-[0_4px_12px_#0008] backdrop-blur-sm hover:border-highlight hover:text-title"
              >
                <RotateCcw aria-hidden="true" className="size-3.5" />
                <span>{en ? "Reset" : "초기화"}</span>
              </button>
            )}
          </div>
        </div>

        <div className={styles.controls}>
          <span className="sr-only" role="status">
            {en ? "Map zoom" : "지도 배율"} {Math.round(scale * 100)}%
          </span>
          <button
            type="button"
            aria-label={en ? "Zoom in" : "확대"}
            disabled={focused || zoom >= 2.5}
            onClick={() => !focused && zoom < 2.5 && setZoom((z) => z + 0.5)}
          >
            <Image
              src="/lor/maps/zoom_plus.webp"
              alt=""
              width={16}
              height={17}
              unoptimized
            />
          </button>
          <button
            type="button"
            aria-label={en ? "Zoom out" : "축소"}
            disabled={!focused && zoom <= 1}
            onClick={() => {
              if (!focusedRegion) {
                if (zoom > 1) {
                  setOffset(origin);
                  setZoom((z) => z - 0.5);
                }
              } else {
                exitRegion(focusedRegion.id);
              }
            }}
          >
            <Image
              src="/lor/maps/zoom_minus.webp"
              alt=""
              width={16}
              height={4}
              unoptimized
              className="h-auto"
            />
          </button>
          <button
            type="button"
            aria-label={en ? "Reset map" : "지도 초기화"}
            onClick={() => {
              resetCamera();
              if (focused) window.location.hash = "world";
            }}
          >
            <Image
              src="/lor/maps/hud_findadventure_128x128.webp"
              alt=""
              width={20}
              height={20}
              unoptimized
            />
          </button>
        </div>
      </main>

      {drawerOpen && (
        <MapFilters
          en={en}
          filter={filter}
          hasActiveFilter={hasActiveFilter}
          results={filteredResults}
          campaignRegions={campaignRegions}
          regionSummaries={regionSummaries}
          totalAdventures={campaignAdventures.length}
          totalRemainingSteps={totalRemainingSteps}
          onChange={updateFilter}
          onReset={resetFilters}
          onShowAllCampaigns={() => selectCampaign("all")}
          onSelectRegion={openRegion}
          onSelectAdventure={openAdventureFromFilter}
          onClose={closeDrawer}
        />
      )}

      {campaignOpen && (
        <CampaignSelector
          en={en}
          currentCampaign={filter.campaign}
          worldSummary={worldCampaignSummary}
          nightmareSummary={nightmareCampaignSummary}
          championSummary={championCampaignSummary}
          totalAdventures={WORLD_ADVENTURES.length}
          onSelect={selectCampaign}
          onClose={closeCampaignSelector}
        />
      )}

      {selectedAdventure && (
        <div className={styles.panelViewport}>
          <div className={styles.panelSlide}>
            <RewardPanel
              key={selectedAdventure.id}
              en={en}
              adventure={selectedAdventure}
              filter={filter}
              claimed={progress.claimed}
              storageError={progress.storageError}
              onToggleStep={progress.toggleStep}
              onSetAllSteps={progress.setAllSteps}
              onClearAdventure={progress.clearAdventure}
              onClose={closePanel}
            />
          </div>
        </div>
      )}
      </div>
      <SiteFooter />
    </div>
  );
}
