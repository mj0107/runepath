"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
  type RefObject,
} from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowUpRight,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronDown,
  Repeat2,
  RotateCcw,
  Star,
  Trophy,
  Undo2,
  X,
} from "lucide-react";
import {
  REGION_LABELS,
  REWARD_META,
  itemCertaintyForCurrency,
  itemMatchesFilter,
  stepMatchesFilter,
  type AdventureFilterState,
  type RegionCode,
  type WorldAdventure,
} from "@/content/adventures";
import { regionLogo } from "@/app/catalog";
import { resourceIcons } from "@/app/resource-icons";
import { localPath } from "@/app/ui";
import { makeClaimKey } from "./progress";
import styles from "./world-map.module.css";

export const WORLDMAP_RETURN_QUERY_KEY = "runepath:worldmap-return-query";

interface RewardPanelProps {
  en: boolean;
  adventure: WorldAdventure;
  filter: AdventureFilterState;
  claimed: ReadonlySet<string>;
  storageError: boolean;
  onToggleStep: (adventureId: string, stepId: string) => void;
  onSetAllSteps: (adventureId: string, stepIds: readonly string[], value: boolean) => void;
  onClearAdventure: (adventureId: string) => void;
  onClose: () => void;
}

function regionName(code: RegionCode | "Any", en: boolean): string {
  if (code === "Any") return en ? "Any region" : "모든 지역";
  return en ? REGION_LABELS[code].en : REGION_LABELS[code].ko;
}

const MOBILE_QUERY = "(max-width: 767px)";
const SHORT_MOBILE_QUERY = "(max-width: 767px) and (max-height: 480px)";
const enPlurals = new Intl.PluralRules("en-US");

function enCount(count: number, one: string, other: string): string {
  return `${count} ${enPlurals.select(count) === "one" ? one : other}`;
}

function makeMediaHook(query: string) {
  return {
    subscribe(callback: () => void) {
      const mql = window.matchMedia(query);
      mql.addEventListener("change", callback);
      return () => mql.removeEventListener("change", callback);
    },
    getSnapshot() {
      return typeof window !== "undefined" && window.matchMedia(query).matches;
    },
    getServerSnapshot() {
      return false;
    },
  };
}

const mobileMedia = makeMediaHook(MOBILE_QUERY);
const shortMobileMedia = makeMediaHook(SHORT_MOBILE_QUERY);

export function useSheetViewport() {
  const isMobile = useSyncExternalStore(
    mobileMedia.subscribe,
    mobileMedia.getSnapshot,
    mobileMedia.getServerSnapshot,
  );
  const isShortMobile = useSyncExternalStore(
    shortMobileMedia.subscribe,
    shortMobileMedia.getSnapshot,
    shortMobileMedia.getServerSnapshot,
  );
  return { isMobile, isShortMobile };
}

const MODAL_FOCUSABLE_SELECTOR =
  'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), summary, [tabindex]:not([tabindex="-1"])';

// 모바일/모달 대화상자가 열린 동안 배경(.catalog-shell)을 inert 처리하고 Tab/Shift+Tab 포커스를 내부에서 순환한다.
export function useModalDialog(
  containerRef: RefObject<HTMLElement | null>,
  active: boolean,
) {
  useEffect(() => {
    if (!active) return;
    const shell = document.querySelector<HTMLElement>(".catalog-shell");
    if (!shell) return;
    const prev = shell.inert;
    shell.inert = true;
    return () => {
      shell.inert = prev;
    };
  }, [active]);

  useEffect(() => {
    if (!active) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== "Tab") return;
      const container = containerRef.current;
      if (!container) return;
      const focusables = [
        ...container.querySelectorAll<HTMLElement>(MODAL_FOCUSABLE_SELECTOR),
      ].filter(
        (el) => el.getClientRects().length > 0 && !el.closest("[inert], [hidden]"),
      );
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const activeEl = document.activeElement;
      const inside = activeEl instanceof HTMLElement && container.contains(activeEl);
      if (event.shiftKey) {
        if (!inside || activeEl === first) {
          event.preventDefault();
          last.focus();
        }
      } else if (!inside || activeEl === last) {
        event.preventDefault();
        first.focus();
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [containerRef, active]);
}

export function RewardPanel({
  en,
  adventure,
  filter,
  claimed,
  storageError,
  onToggleStep,
  onSetAllSteps,
  onClearAdventure,
  onClose,
}: RewardPanelProps) {
  const { isMobile, isShortMobile } = useSheetViewport();
  const [undoClear, setUndoClear] = useState<{
    adventureId: string;
    stepIds: readonly string[];
  } | null>(null);
  const titleId = useId();
  const panelRef = useRef<HTMLElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const checkAllBtnRef = useRef<HTMLButtonElement>(null);
  const clearBtnRef = useRef<HTMLButtonElement>(null);
  const undoBtnRef = useRef<HTMLButtonElement>(null);
  const checkboxRefs = useRef<Map<string, HTMLInputElement>>(new Map());
  const pendingFocusRef = useRef<
    "clear" | "undo" | { checkboxStepId: string } | null
  >(null);

  useModalDialog(panelRef, isMobile);

  useEffect(() => {
    const panel = panelRef.current;
    if (panel) {
      panel.scrollTop = 0;
    }
    closeRef.current?.focus({ preventScroll: true });

    if (panel && !isMobile && typeof window !== "undefined") {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const rect = panel.getBoundingClientRect();
      if (rect.top < 0 || rect.bottom > window.innerHeight) {
        panel.scrollIntoView({
          block: "nearest",
          behavior: reduced ? "auto" : "smooth",
        });
      }
    }
  }, [adventure.id, isMobile]);

  const isZoe = adventure.guideSlug === "zoe";
  const hasItemFilter = Boolean(
    filter.currency || filter.rewardRegion || filter.champion,
  );
  // 반복 보상 단계는 완료 총계와 체크 대상에서 제외한다.
  const claimableSteps = adventure.rewards.filter((step) => !step.repeatable);
  const totalSteps = claimableSteps.length;
  const claimedCount = claimableSteps.filter((step) =>
    claimed.has(makeClaimKey(adventure.id, step.id)),
  ).length;
  const isComplete = !adventure.variableSlots && totalSteps > 0 && claimedCount === totalSteps;
  const progressPct = totalSteps > 0 ? Math.round((claimedCount / totalSteps) * 100) : 0;

  const visibleSteps = adventure.rewards
    .map((step, index) => ({
      step,
      index,
      isClaimed:
        !step.repeatable && claimed.has(makeClaimKey(adventure.id, step.id)),
      isMatch: hasItemFilter && stepMatchesFilter(step, filter),
    }))
    .filter(({ step, isClaimed }) =>
      !filter.unclaimedOnly || step.repeatable ? true : !isClaimed,
    );

  function handleGuideClick() {
    if (typeof window === "undefined") return;
    try {
      if (window.location.search) {
        window.sessionStorage.setItem(
          WORLDMAP_RETURN_QUERY_KEY,
          window.location.search,
        );
      } else {
        window.sessionStorage.removeItem(WORLDMAP_RETURN_QUERY_KEY);
      }
    } catch {
      // sessionStorage 차단 환경에서는 기본 뒤로 가기 동작 유지
    }
  }

  const activeUndo =
    undoClear && undoClear.adventureId === adventure.id ? undoClear : null;

  // 버튼이나 체크박스가 리렌더 후 사라질 때 포커스가 BODY로 떨어지지 않도록 대응 요소로 이동한다.
  useEffect(() => {
    const target = pendingFocusRef.current;
    if (!target) return;
    pendingFocusRef.current = null;

    if (target === "undo") {
      (undoBtnRef.current ?? checkAllBtnRef.current ?? closeRef.current)?.focus({
        preventScroll: true,
      });
      return;
    }
    if (target === "clear") {
      (clearBtnRef.current ?? closeRef.current)?.focus({ preventScroll: true });
      return;
    }
    const nextCheckbox = checkboxRefs.current.get(target.checkboxStepId);
    (nextCheckbox ?? clearBtnRef.current ?? closeRef.current)?.focus({
      preventScroll: true,
    });
  }, [claimedCount, activeUndo, visibleSteps.length]);

  function handleCheckAll() {
    pendingFocusRef.current = "clear";
    setUndoClear(null);
    onSetAllSteps(
      adventure.id,
      claimableSteps.map((s) => s.id),
      true,
    );
  }

  function handleClearChecks() {
    const prevIds = claimableSteps
      .filter((step) => claimed.has(makeClaimKey(adventure.id, step.id)))
      .map((step) => step.id);
    if (prevIds.length === 0) return;
    pendingFocusRef.current = "undo";
    setUndoClear({ adventureId: adventure.id, stepIds: prevIds });
    onClearAdventure(adventure.id);
  }

  function handleUndoClear() {
    if (!activeUndo) return;
    pendingFocusRef.current = "clear";
    onSetAllSteps(adventure.id, activeUndo.stepIds, true);
    setUndoClear(null);
  }

  function handleStepToggle(stepId: string, currentlyClaimed: boolean) {
    if (filter.unclaimedOnly && !currentlyClaimed) {
      const visibleClaimableIds = visibleSteps
        .filter((entry) => !entry.step.repeatable)
        .map((entry) => entry.step.id);
      const currentIdx = visibleClaimableIds.indexOf(stepId);
      const nextStepId =
        currentIdx >= 0
          ? (visibleClaimableIds[currentIdx + 1] ??
            visibleClaimableIds[currentIdx - 1])
          : undefined;
      pendingFocusRef.current = nextStepId
        ? { checkboxStepId: nextStepId }
        : "clear";
    }
    setUndoClear(null);
    onToggleStep(adventure.id, stepId);
  }

  const content = (
    <>
      <div
        aria-hidden="true"
        onClick={onClose}
        className="fixed inset-0 z-40 bg-black/50 md:hidden"
      />
      <aside
        ref={panelRef}
        role="dialog"
        aria-modal={isMobile ? "true" : "false"}
        aria-labelledby={titleId}
        className={`${styles.panelEnter} thin-scrollbar fixed inset-x-0 bottom-0 z-50 flex flex-col overflow-y-auto overscroll-contain border-t-2 bg-[#0d1623]/98 shadow-[0_-12px_40px_#000b] backdrop-blur-md md:absolute md:inset-x-auto md:inset-y-0 md:end-0 md:z-20 md:max-h-none md:w-[min(92vw,420px)] md:border-t-0 md:border-s-2 md:shadow-[-12px_0_40px_#000b] ${
          isShortMobile
            ? "max-h-[calc(100dvh-0.5rem)]"
            : "max-h-[min(86dvh,calc(100dvh-0.5rem))]"
        } ${isZoe ? "border-[#ffdd8b]" : "border-ornament/75"}`}
      >
        <div
          className={`z-10 border-b border-ornament/35 bg-[#0e1928]/95 backdrop-blur-sm md:sticky md:top-0 md:px-5 md:pt-5 md:pb-4 ${
            isShortMobile ? "px-3.5 pt-3 pb-2.5" : "px-4 pt-4 pb-3.5"
          }`}
        >
        <div className="flex items-start justify-between gap-2">
          <div className="flex min-w-0 flex-1 items-center gap-3 md:gap-3.5">
            <Image
              src={adventure.boss.portrait}
              alt=""
              width={64}
              height={64}
              unoptimized
              className={`shrink-0 rounded-full object-cover object-top ${
                isShortMobile ? "size-11" : "size-16"
              } ${
                isZoe
                  ? "border-2 border-[#ffdd8b] shadow-[0_0_16px_#ffca4a66]"
                  : "border-2 border-ornament/80"
              }`}
            />
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-1.5 text-xs leading-none font-semibold">
                <span
                  className={`rounded-[2px] border px-1.5 py-1 ${
                    adventure.campaign === "nightmare"
                      ? "border-status-danger-border/70 bg-status-danger-bg text-status-danger-text"
                      : adventure.campaign === "champion"
                        ? "border-[#6fa8dc]/70 bg-[#142840] text-[#cde8ff]"
                        : "border-status-info-border/60 bg-status-info-bg text-status-info-text"
                  }`}
                >
                  {adventure.campaign === "nightmare"
                    ? en
                      ? "Nightmare"
                      : "악몽"
                    : adventure.campaign === "champion"
                      ? en
                        ? "Champion Campaign"
                        : "챔피언 캠페인"
                      : en
                        ? "World"
                        : "세계 모험"}
                </span>
                <span className="inline-flex items-center gap-1 rounded-[2px] border border-[#ffbf68]/50 bg-[#2b2012] px-1.5 py-1 text-title tabular-nums">
                  <Star
                    aria-hidden="true"
                    className="size-3 fill-[#f47745] text-[#ffbf68]"
                  />
                  <span className="sr-only">{en ? "Difficulty " : "난이도 "}</span>
                  {adventure.stars}
                </span>
                {isZoe && (
                  <span className="rounded-[2px] border border-[#ffdd8b]/80 bg-[#4d3812] px-1.5 py-1 font-bold text-title">
                    {en ? "Endgame guide" : "조이 공략"}
                  </span>
                )}
              </div>
              <h2
                id={titleId}
                className="mt-1.5 text-lg leading-snug font-bold text-balance text-title"
              >
                {en ? adventure.name.en : adventure.name.ko}
              </h2>
              <p className="mt-0.5 text-sm leading-snug text-parchment">
                {en ? adventure.boss.en : adventure.boss.ko}
              </p>
            </div>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label={en ? "Close reward panel" : "보상 패널 닫기"}
            className="-me-2 -mt-1.5 grid size-10 shrink-0 place-items-center rounded-[2px] border border-transparent text-muted transition-colors hover:border-ornament/50 hover:bg-white/5 hover:text-title focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-title"
          >
            <X aria-hidden="true" className="size-5" />
          </button>
        </div>

        {/* 모험 지역 + 진행도 + (가로 짧은 화면에서는 조이 공략 버튼도 같은 행에 배치) */}
        <div
          className={
            isShortMobile
              ? "mt-1.5 flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5"
              : ""
          }
        >
          <div
            className={`flex flex-wrap items-center gap-1.5 text-xs text-muted ${
              isShortMobile ? "" : "mt-3.5"
            }`}
          >
            <span className="font-semibold text-parchment">
              {en ? "Adventure region" : "모험 지역"}:
            </span>
            {adventure.regions.map((code) => (
              <span
                key={code}
                className="inline-flex items-center gap-1 rounded-full border border-ornament/35 bg-[#152235] px-2 py-0.5 text-parchment"
              >
                <Image
                  src={regionLogo(code)}
                  alt=""
                  width={14}
                  height={14}
                  unoptimized
                  className="size-3.5 shrink-0 object-contain"
                />
                {regionName(code, en)}
              </span>
            ))}
          </div>

          <div className={isShortMobile ? "flex items-center gap-2" : "mt-3"}>
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span
                className={`inline-flex items-center gap-1 font-semibold tabular-nums ${
                  isComplete ? "text-status-ok-text" : "text-parchment"
                }`}
              >
                {isComplete && (
                  <CheckCircle2 aria-hidden="true" className="size-3.5 shrink-0" />
                )}
                {adventure.variableSlots
                  ? en
                    ? `${enCount(claimedCount, "reward", "rewards")} claimed (variable, excl. repeat)`
                    : `보상 ${claimedCount}개 획득 (총횟수 가변, 반복 제외)`
                  : isComplete
                    ? en
                      ? `All claimed (${claimedCount}/${totalSteps})`
                      : `모든 보상 획득 (${claimedCount}/${totalSteps})`
                    : en
                      ? `${claimedCount} / ${totalSteps} claimed (${progressPct}%)`
                      : `${claimedCount} / ${totalSteps} 획득 (${progressPct}%)`}
              </span>
              <div className="-me-1.5 flex items-center gap-1">
                {activeUndo && (
                  <button
                    ref={undoBtnRef}
                    type="button"
                    onClick={handleUndoClear}
                    className="inline-flex min-h-9 items-center gap-1 px-1.5 text-xs font-semibold text-title underline underline-offset-4 hover:text-[#fff3cc]"
                  >
                    <Undo2 aria-hidden="true" className="size-3" />
                    {en ? "Undo" : "되돌리기"}
                  </button>
                )}
                {!adventure.variableSlots && claimedCount < totalSteps && (
                  <button
                    ref={checkAllBtnRef}
                    type="button"
                    onClick={handleCheckAll}
                    className="inline-flex min-h-9 items-center px-1.5 text-xs font-semibold text-accent underline underline-offset-4 hover:text-title"
                  >
                    {en ? "Check all" : "모두 체크"}
                  </button>
                )}
                {claimedCount > 0 && (
                  <button
                    ref={clearBtnRef}
                    type="button"
                    onClick={handleClearChecks}
                    className="inline-flex min-h-9 items-center gap-1 px-1.5 text-xs font-semibold text-muted underline underline-offset-4 hover:text-title"
                  >
                    <RotateCcw aria-hidden="true" className="size-3" />
                    {en ? "Clear checks" : "체크 해제"}
                  </button>
                )}
              </div>
            </div>
            {!adventure.variableSlots && !isShortMobile && (
              <div
                className="mt-1.5 h-2 overflow-hidden rounded-full bg-[#1d2d44]"
                aria-hidden="true"
              >
                <div
                  className={`h-full transition-[width] duration-200 ${
                    isComplete ? "bg-[#5bd39b]" : "bg-[#f0ca80]"
                  }`}
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            )}
          </div>

          {isZoe && isShortMobile && (
            <Link
              href={localPath("/adventures/zoe", en)}
              onClick={handleGuideClick}
              className="inline-flex min-h-9 items-center justify-center gap-1.5 rounded-[3px] border border-[#ffe299] bg-linear-to-b from-[#785414] to-[#4d340a] px-3 py-1 text-xs font-bold text-title shadow-[0_0_12px_#ffca4a33] transition-colors hover:from-[#855e18] hover:to-[#5c3e0d]"
            >
              <BookOpen aria-hidden="true" className="size-3.5 shrink-0" />
              <span>{en ? "View Zoe guide" : "조이 공략 보기"}</span>
              <ArrowUpRight aria-hidden="true" className="size-3.5 shrink-0" />
            </Link>
          )}
        </div>

        <div role="status" aria-live="polite" className="sr-only">
          {activeUndo
            ? en
              ? `Cleared ${enCount(activeUndo.stepIds.length, "check", "checks")}.`
              : `체크 ${activeUndo.stepIds.length}개를 해제했습니다.`
            : isComplete
              ? en
                ? "All rewards claimed."
                : "모든 보상을 획득했습니다."
              : ""}
        </div>

        {/* 조이 전용 공략 버튼 (세로 모바일/데스크톱) */}
        {isZoe && !isShortMobile && (
          <Link
            href={localPath("/adventures/zoe", en)}
            onClick={handleGuideClick}
            className="mt-3 flex min-h-11 w-full items-center justify-center gap-2 rounded-[3px] border border-[#ffe299] bg-linear-to-b from-[#785414] to-[#4d340a] px-4 py-2 text-sm font-bold text-title shadow-[0_0_16px_#ffca4a33] transition-colors hover:from-[#855e18] hover:to-[#5c3e0d]"
          >
            <BookOpen aria-hidden="true" className="size-4 shrink-0" />
            <span>{en ? "View Zoe guide" : "조이 공략 보기"}</span>
            <ArrowUpRight aria-hidden="true" className="size-4 shrink-0" />
          </Link>
        )}
      </div>

      <div className={isShortMobile ? "space-y-2.5 px-3.5 py-3" : "space-y-4 px-4 py-4 md:px-5 md:py-5"}>
        {/* 클리어 조건 (챔피언 지역) */}
        <details
          key={`${adventure.id}-${isShortMobile}`}
          open={!isShortMobile}
          className="group"
        >
          <summary className="flex min-h-10 cursor-pointer list-none items-center justify-between gap-2 py-1 text-sm font-bold text-heading [&::-webkit-details-marker]:hidden">
            <span>
              {adventure.requiredChampion
                ? en
                  ? "Clear condition (required champion)"
                  : "클리어 조건 (필수 챔피언)"
                : en
                  ? "Clear conditions (champion regions)"
                  : "클리어 조건 (챔피언 지역)"}
            </span>
            <ChevronDown
              aria-hidden="true"
              className="size-4 shrink-0 text-accent transition-transform group-open:rotate-180"
            />
          </summary>
          {adventure.requiredChampion ? (
            <div className="mt-2 flex items-center justify-between gap-2.5 rounded-[3px] border border-[#6fa8dc]/55 bg-[#122033] px-3 py-2">
              <div className="flex min-w-0 items-center gap-2.5">
                <Image
                  src={`/lor/champions/240/${adventure.requiredChampion.id}.webp`}
                  alt=""
                  width={36}
                  height={36}
                  unoptimized
                  className="size-9 shrink-0 rounded-full border border-[#dfb866] object-cover object-top"
                />
                <div className="min-w-0">
                  <p className="truncate text-sm font-bold text-title">
                    {en
                      ? adventure.requiredChampion.en
                      : adventure.requiredChampion.ko}
                  </p>
                  <p className="text-xs font-semibold text-[#cde8ff] tabular-nums">
                    {en
                      ? `${adventure.requiredChampion.stars}★ required`
                      : `${adventure.requiredChampion.stars}성 필수`}
                  </p>
                </div>
              </div>
              <Link
                href={localPath(`/champions/${adventure.requiredChampion.slug}`, en)}
                className="inline-flex min-h-9 shrink-0 items-center gap-1 rounded-[2px] border border-ornament/55 bg-[#1a2b42] px-2.5 text-xs font-semibold text-accent transition-colors hover:border-highlight hover:text-title"
              >
                <span>{en ? "Guide" : "공략"}</span>
                <ArrowUpRight aria-hidden="true" className="size-3.5" />
              </Link>
            </div>
          ) : adventure.variableSlots ? (
            <p className="mt-1.5 text-xs leading-relaxed text-parchment/90">
              {en
                ? "Each champion with a full constellation has a reward slot. Your first win with each one earns the next reward. The region shown on a reward belongs to the reward, not the champion."
                : "6성까지 성장할 수 있는 챔피언마다 첫 승리 시 다음 보상을 받습니다. 보상에 표시된 지역은 보상 재화의 지역이며 다른 지역 챔피언으로도 도전할 수 있습니다."}
            </p>
          ) : (
            <ul className="mt-2 flex flex-wrap gap-1.5">
              {adventure.clearConditions.map((condition, idx) => (
                <li
                  key={`${condition.region}-${idx}`}
                  className="inline-flex items-center gap-1.5 rounded-[2px] border border-ornament/40 bg-[#142236] px-2.5 py-1 text-xs font-semibold text-parchment"
                >
                  {condition.region !== "Any" && (
                    <Image
                      src={regionLogo(condition.region)}
                      alt=""
                      width={16}
                      height={16}
                      unoptimized
                      className="size-4 shrink-0 object-contain"
                    />
                  )}
                  <span>{regionName(condition.region, en)}</span>
                  <span className="text-accent tabular-nums">×{condition.count}</span>
                </li>
              ))}
            </ul>
          )}
        </details>

        {/* 보상 체크리스트 */}
        <section aria-labelledby={`${titleId}-rewards`}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3
              id={`${titleId}-rewards`}
              className="text-sm font-bold text-heading"
            >
              {en ? "Clear rewards" : "단계별 클리어 보상"}
            </h3>
            <a
              href={adventure.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="-me-1 inline-flex min-h-9 items-center gap-1 px-1 text-xs text-accent underline underline-offset-4 hover:text-title"
            >
              {en ? "LoR Wiki source" : "LoR 위키 출처"}
              <ArrowUpRight aria-hidden="true" className="size-3.5" />
            </a>
          </div>

          <p
            className={`mt-1 text-xs leading-5 ${
              storageError ? "font-semibold text-status-danger-text" : "text-muted"
            }`}
          >
            {storageError
              ? en
                ? "Browser storage is unavailable, so checks only last in this tab."
                : "브라우저 저장소를 쓸 수 없어 현재 탭에서만 유지됩니다."
              : en
                ? "Check off rewards you have claimed. Progress is saved in this browser."
                : "획득한 보상을 체크하면 현재 브라우저에 저장됩니다."}
          </p>

          {visibleSteps.length === 0 ? (
            <p className="mt-3 rounded-[2px] border border-ornament/30 bg-[#131e2f] px-3 py-3 text-xs text-muted">
              {en
                ? "No unclaimed rewards remain in this adventure."
                : "이 모험에 남은 미획득 보상이 없습니다."}
            </p>
          ) : (
            <ol className={isShortMobile ? "mt-1.5 space-y-2" : "mt-3 space-y-2"}>
              {visibleSteps.map(({ step, index, isClaimed, isMatch }) => {
                const stepNumber = step.repeatable
                  ? `${index + 1}+`
                  : en
                    ? `${index + 1}`
                    : `${index + 1}회`;

                const rowContent = (
                  <>
                    {step.repeatable ? (
                      <span
                        title={en ? "Repeatable reward" : "반복 보상"}
                        className="mt-[3px] grid size-5 shrink-0 place-items-center rounded-[2px] border border-ornament/45 bg-[#192434] text-accent"
                      >
                        <Repeat2 aria-hidden="true" className="size-3.5" />
                      </span>
                    ) : (
                      <span className="relative mt-[3px] flex size-5 shrink-0 items-center justify-center">
                        <input
                          ref={(el) => {
                            if (el) checkboxRefs.current.set(step.id, el);
                            else checkboxRefs.current.delete(step.id);
                          }}
                          type="checkbox"
                          checked={isClaimed}
                          onChange={() => handleStepToggle(step.id, isClaimed)}
                          className="peer size-5 appearance-none rounded-[2px] border border-ornament/80 bg-[#0d1624] checked:border-[#5bd39b] checked:bg-[#2a7d56] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-title"
                        />
                        <Check
                          aria-hidden="true"
                          className="pointer-events-none absolute size-3.5 text-white opacity-0 peer-checked:opacity-100"
                        />
                      </span>
                    )}

                    <span className="mt-[5px] w-8 shrink-0 text-xs leading-4 font-bold text-accent tabular-nums">
                      {stepNumber}
                    </span>

                    <span className="min-w-0 flex-1 space-y-1.5">
                      {step.items.map((item, itemIdx) => {
                        const meta = REWARD_META[item.kind];
                        const matchedItem =
                          hasItemFilter && itemMatchesFilter(item, filter);
                        const certainty = itemCertaintyForCurrency(
                          item,
                          filter.currency,
                        );
                        const label = item.customLabel
                          ? en
                            ? item.customLabel.en
                            : item.customLabel.ko
                          : item.championName
                            ? en
                              ? `${item.championName.en} ${meta.en}`
                              : `${item.championName.ko} 파편`
                            : en
                              ? meta.en
                              : meta.ko;
                        const tip = en
                          ? (item.enTip ?? meta.enTip)
                          : (item.koTip ?? meta.koTip);
                        const isRegionalKind =
                          item.kind === "silverStarVessel" ||
                          item.kind === "goldStarVessel" ||
                          item.kind === "minorGemstoneVessel" ||
                          item.kind === "majorGemstoneVessel" ||
                          item.kind === "novaCrystalVessel" ||
                          item.kind === "starCrystal" ||
                          item.kind === "novaShard" ||
                          item.kind === "novaCrystal" ||
                          item.kind === "gemstone";

                        const iconSrc = item.customIcon ?? meta.icon;
                        return (
                          <span
                            key={`${step.id}-${item.kind}-${itemIdx}`}
                            title={tip}
                            className={`flex items-start gap-2 ${
                              matchedItem ? "text-title" : "text-parchment"
                            }`}
                          >
                            {iconSrc ? (
                              <Image
                                src={iconSrc}
                                alt=""
                                width={26}
                                height={26}
                                unoptimized
                                className="size-6.5 shrink-0 object-contain"
                              />
                            ) : (
                              <Trophy
                                aria-hidden="true"
                                className="size-6.5 shrink-0 p-1 text-accent"
                              />
                            )}
                            <span className="min-w-0 flex-1">
                              <span className="flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5 text-[0.8125rem] font-semibold">
                                <span className={isClaimed ? "line-through" : ""}>
                                  {label}
                                </span>
                                {item.kind !== "title" && (
                                  <span className="text-accent tabular-nums">
                                    ×{item.amount}
                                  </span>
                                )}
                              </span>
                              <span className="mt-0.5 flex flex-wrap items-center gap-1">
                                {matchedItem && (
                                  <span className="rounded-[2px] border border-highlight/75 bg-[#362c16] px-1 py-0.5 text-[0.6875rem] leading-tight font-bold text-title">
                                    {en ? "Match" : "일치"}
                                  </span>
                                )}
                                {step.repeatable && (
                                  <span className="rounded-[2px] border border-status-info-border/55 bg-status-info-bg px-1 py-0.5 text-[0.6875rem] leading-tight font-semibold text-status-info-text">
                                    {en ? "Repeatable" : "반복"}
                                  </span>
                                )}
                                <span
                                  className={`rounded-[2px] border px-1 py-0.5 text-[0.6875rem] leading-none font-semibold ${
                                    certainty === "guaranteed"
                                      ? "border-status-ok-border/55 bg-status-ok-bg text-status-ok-text"
                                      : "border-edge/70 bg-status-warn-bg text-status-warn-text"
                                  }`}
                                >
                                  {certainty === "guaranteed"
                                    ? en
                                      ? "Guaranteed"
                                      : "확정"
                                    : en
                                      ? "Random"
                                      : "무작위 용기"}
                                </span>
                                {item.region ? (
                                  <span className="inline-flex items-center gap-0.5 rounded-[2px] border border-ornament/40 bg-[#19293f] px-1 py-0.5 text-[0.6875rem] leading-none text-parchment">
                                    <Image
                                      src={regionLogo(item.region)}
                                      alt=""
                                      width={12}
                                      height={12}
                                      unoptimized
                                      className="size-3 shrink-0 object-contain"
                                    />
                                    {regionName(item.region, en)}
                                  </span>
                                ) : (
                                  isRegionalKind && (
                                    <span className="rounded-[2px] border border-ornament/30 bg-[#1c2330] px-1 py-0.5 text-[0.6875rem] leading-none text-muted">
                                      {en ? "Random region" : "무작위 지역"}
                                    </span>
                                  )
                                )}
                              </span>
                            </span>
                          </span>
                        );
                      })}

                      {step.legendPoints && (
                        <span className="flex items-center gap-2 text-[0.8125rem] font-semibold text-parchment tabular-nums">
                          <span className="grid size-6.5 shrink-0 place-items-center">
                            <Image
                              src={resourceIcons.progression.Legend_Points}
                              alt=""
                              width={16}
                              height={18}
                              unoptimized
                              className="h-4.5 w-4 object-contain"
                            />
                          </span>
                          <span>
                            +{step.legendPoints.toLocaleString(en ? "en-US" : "ko-KR")} LP
                          </span>
                        </span>
                      )}
                    </span>
                  </>
                );

                return (
                  <li
                    key={step.id}
                    className={`rounded-[3px] border transition-colors ${
                      isClaimed
                        ? "border-status-ok-border/65 bg-[#10241d]/75 opacity-80"
                        : isMatch
                          ? "border-[#ffdd8b]/80 bg-[#252419]/90 shadow-[inset_0_0_0_1px_#ffdd8b22]"
                          : "border-ornament/55 bg-[#131e2e]/90"
                    }`}
                  >
                    {step.repeatable ? (
                      <div className="flex min-h-12 items-start gap-2.5 p-2.5">
                        {rowContent}
                      </div>
                    ) : (
                      <label className="flex min-h-12 cursor-pointer items-start gap-2.5 p-2.5">
                        {rowContent}
                      </label>
                    )}
                  </li>
                );
              })}
            </ol>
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
