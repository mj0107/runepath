"use client";
import { ArrowRight } from "lucide-react";
import { useUi } from "@/app/_components/locale";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useId, useRef, useState, type ReactNode } from "react";
import type { Entry } from "@/content/glossary";

import { EffectText, KeywordIcon } from "./keyword-icon";

let closeActive: (() => void) | null = null;

export function Term({
  entry,
  label,
  showIcon = false,
  triggerClassName,
  onSelectPower,
  guidePath,
}: {
  entry: Entry;
  label: ReactNode;
  showIcon?: boolean;
  triggerClassName?: string;
  onSelectPower?: (index: number) => void;
  guidePath?: string;
}) {
  const { en, t } = useUi();
  const id = useId();
  const containerRef = useRef<HTMLSpanElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const closeTimerRef = useRef<number | null>(null);
  const hoveredRef = useRef(false);
  const isRelic = entry.kind === "relic";
  const isPower = entry.kind === "power";
  const isRecommendedPower = entry.kind === "recommendedPower";
  const isInteractive =
    isRelic || (isPower && Boolean(onSelectPower || guidePath)) || isRecommendedPower;

  const canHoverPreview = isInteractive || entry.kind === "tooltipPower";

  const [position, setPosition] = useState<{
    left: number;
    top: number;
    width: number;
    maxHeight: number;
    transform: string;
  } | null>(null);

  const cancelClose = useCallback(() => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  const close = useCallback(
    function closeCurrent() {
      cancelClose();
      hoveredRef.current = false;
      setPosition(null);
      if (closeActive === closeCurrent) closeActive = null;
    },
    [cancelClose],
  );

  const scheduleClose = useCallback(() => {
    cancelClose();
    hoveredRef.current = false;
    closeTimerRef.current = window.setTimeout(close, 150);
  }, [cancelClose, close]);

  const updatePosition = useCallback((button: HTMLButtonElement) => {
    const rect = button.getBoundingClientRect();
    const above = rect.top > innerHeight - rect.bottom;
    const maxHeight = (above ? rect.top : innerHeight - rect.bottom) - 20;
    const width = Math.min(
      innerWidth - 24,
      entry.kind !== "card" ? 260 : Math.min(242, (maxHeight * 680) / 1024),
    );
    setPosition({
      width,
      maxHeight,
      left: Math.max(
        12,
        Math.min(innerWidth - width - 12, rect.left + (rect.width - width) / 2),
      ),
      top: above ? rect.top - 6 : rect.bottom + 6,
      transform: above ? "translateY(-100%)" : "none",
    });
  }, [entry.kind]);

  function show(button: HTMLButtonElement) {
    if (closeActive && closeActive !== close) closeActive();
    closeActive = close;
    cancelClose();
    updatePosition(button);
  }

  useEffect(() => {
    return () => {
      cancelClose();
      if (closeActive === close) closeActive = null;
    };
  }, [cancelClose, close]);

  useEffect(() => {
    if (!position) return;
    const escape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        e.stopPropagation();
        const focusInside = containerRef.current?.contains(
          document.activeElement,
        );
        if (focusInside) buttonRef.current?.focus();
        close();
      }
    };
    const outside = (e: PointerEvent) => {
      if (!containerRef.current?.contains(e.target as Node)) close();
    };
    const onScrollOrResize = (e: Event) => {
      if (
        e.type === "scroll" &&
        containerRef.current?.contains(e.target as Node)
      )
        return;
      const button = buttonRef.current;
      if (button?.matches(":focus-visible")) {
        const rect = button.getBoundingClientRect();
        if (rect.bottom > 0 && rect.top < innerHeight) {
          updatePosition(button);
          return;
        }
      }
      close();
    };
    window.addEventListener("keydown", escape, true);
    window.addEventListener("pointerdown", outside);
    window.addEventListener("scroll", onScrollOrResize, true);
    window.addEventListener("resize", onScrollOrResize);
    return () => {
      window.removeEventListener("keydown", escape, true);
      window.removeEventListener("pointerdown", outside);
      window.removeEventListener("scroll", onScrollOrResize, true);
      window.removeEventListener("resize", onScrollOrResize);
    };
  }, [position, close, updatePosition]);

  return (
    <span ref={containerRef} className="inline">
      <button
        ref={buttonRef}
        id={id}
        type="button"
        className={
          triggerClassName ??
          "cursor-help text-[#f4d49a] underline decoration-dotted decoration-[#cfac72aa] underline-offset-4 hover:text-white focus-visible:outline-2"
        }
        aria-describedby={
          !isInteractive && position ? id + "-preview" : undefined
        }
        aria-expanded={isInteractive ? Boolean(position) : undefined}
        aria-controls={isInteractive && position ? id + "-preview" : undefined}
        onPointerEnter={(e) => {
          if (e.pointerType === "mouse") {
            hoveredRef.current = true;
            show(e.currentTarget);
          }
        }}
        onPointerLeave={(e) => {
          if (e.pointerType === "mouse") {
            if (canHoverPreview) {
              scheduleClose();
            } else {
              close();
            }
          }
        }}
        onFocus={(e) => {
          if (e.currentTarget.matches(":focus-visible")) {
            e.currentTarget.scrollIntoView({ block: "nearest", inline: "nearest", behavior: "instant" });
            show(e.currentTarget);
          }
        }}
        onBlur={(e) => {
          if (!containerRef.current?.contains(e.relatedTarget as Node | null)) {
            close();
          }
        }}
        onClick={(e) => {
          if (position && !hoveredRef.current) {
            close();
          } else {
            show(e.currentTarget);
          }
        }}
      >
        {showIcon && entry.kind === "keyword" && (
          <KeywordIcon name={entry.name} />
        )}
        {label}
      </button>
      {position && (
        <span
          id={id + "-preview"}
          role={isInteractive ? "region" : "tooltip"}
          aria-label={isInteractive ? entry.name : undefined}
          style={position}
          onPointerEnter={(e) => {
            if (canHoverPreview && e.pointerType === "mouse") {
              hoveredRef.current = true;
              cancelClose();
            }
          }}
          onPointerLeave={(e) => {
            if (canHoverPreview && e.pointerType === "mouse") {
              scheduleClose();
            }
          }}
          onBlur={(e) => {
            if (
              isInteractive &&
              !containerRef.current?.contains(e.relatedTarget as Node | null)
            ) {
              close();
            }
          }}
          className={
            "fixed z-50 block text-center text-sm leading-relaxed font-normal drop-shadow-xl " +
            (canHoverPreview ? "" : "pointer-events-none ") +
            (entry.kind !== "card"
              ? "overflow-y-auto overscroll-contain rounded-md border border-[#b49259] bg-[#101925] p-3 text-[#eee4d4]"
              : "")
          }
        >
          {entry.src && (
            <Image
              src={entry.src}
              unoptimized
              loading="eager"
              width={entry.kind !== "card" ? 72 : 680}
              height={entry.kind !== "card" ? 72 : 1024}
              className={entry.kind !== "card" ? "mx-auto" : "w-full"}
              alt={
                entry.kind !== "card"
                  ? ""
                  : entry.name + " " + entry.description
              }
            />
          )}
          {entry.kind !== "card" && (
            <>
              {isPower && (
                <span className="mt-1 block text-xs font-semibold text-ornament">
                  {entry.star}
                  {t("starPower")}
                </span>
              )}
              {isRecommendedPower && (
                <span className="mt-1 block text-xs font-semibold text-ornament">
                  {t("powers")}
                </span>
              )}
              <strong className="block text-heading">
                {entry.kind === "keyword" && <KeywordIcon name={entry.name} />}
                {entry.name}
              </strong>
              <span className="block whitespace-pre-line">
                {entry.kind === "keyword" ? (
                  entry.description
                ) : (
                  <EffectText text={entry.description} />
                )}
              </span>
            </>
          )}
          {isRelic && (
            <Link
              href={`${en ? "/en" : ""}/relics?relic=${entry.id}`}
              onClick={close}
              className="mt-2.5 inline-flex min-h-9 items-center justify-center gap-1 rounded-[2px] border border-edge bg-[#182233] px-3 py-1.5 text-[0.8125rem] font-semibold text-[#ffdc90] transition-[background-color,border-color] duration-150 ease-out hover:border-highlight hover:bg-[#23375c]"
            >
              <span>{t("users")}</span>
              <ArrowRight aria-hidden="true" size="1em" className="inline-block shrink-0 align-middle" />
            </Link>
          )}
          {isPower && (onSelectPower || guidePath) && (
            <a
              href={guidePath ? `${guidePath}#star-power-${entry.star}` : "#constellation"}
              onClick={(e) => {
                close();
                if (!onSelectPower) return;
                e.preventDefault();
                onSelectPower(entry.index);
              }}
              className="mt-2.5 inline-flex min-h-9 items-center justify-center gap-1 rounded-[2px] border border-edge bg-[#182233] px-3 py-1.5 text-[0.8125rem] font-semibold text-[#ffdc90] transition-[background-color,border-color] duration-150 ease-out hover:border-highlight hover:bg-[#23375c]"
            >
              <span>{t("viewStars")}</span>
              <ArrowRight aria-hidden="true" size="1em" className="inline-block shrink-0 align-middle" />
            </a>
          )}
          {isRecommendedPower && (
            <a
              href={`${guidePath ?? ""}#power-${entry.id}`}
              onClick={close}
              className="mt-2.5 inline-flex min-h-9 items-center justify-center gap-1 rounded-[2px] border border-edge bg-[#182233] px-3 py-1.5 text-[0.8125rem] font-semibold text-[#ffdc90] transition-[background-color,border-color] duration-150 ease-out hover:border-highlight hover:bg-[#23375c]"
            >
              <span>{t("viewPower")}</span>
              <ArrowRight aria-hidden="true" size="1em" className="inline-block shrink-0 align-middle" />
            </a>
          )}
        </span>
      )}
    </span>
  );
}
