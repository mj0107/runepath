"use client";

import Image from "next/image";
import { useEffect, useId, useState } from "react";
import type { Entry } from "@/content/glossary";

export function Term({ entry, label }: { entry: Entry; label: string }) {
  const id = useId();
  const [position, setPosition] = useState<{
    left: number;
    top: number;
    width: number;
    maxHeight: number;
    transform: string;
  } | null>(null);
  function show(button: HTMLButtonElement) {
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
      top: above ? rect.top - 8 : rect.bottom + 8,
      transform: above ? "translateY(-100%)" : "none",
    });
  }
  useEffect(() => {
    if (!position) return;
    const close = () => setPosition(null);
    const escape = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    const outside = (e: PointerEvent) => {
      if (!document.getElementById(id)?.contains(e.target as Node)) close();
    };
    window.addEventListener("keydown", escape);
    window.addEventListener("pointerdown", outside);
    window.addEventListener("scroll", close, true);
    window.addEventListener("resize", close);
    return () => {
      window.removeEventListener("keydown", escape);
      window.removeEventListener("pointerdown", outside);
      window.removeEventListener("scroll", close, true);
      window.removeEventListener("resize", close);
    };
  }, [position, id]);
  return (
    <>
      <button
        id={id}
        type="button"
        className="cursor-help text-[#f4d49a] underline decoration-dotted decoration-[#cfac72aa] underline-offset-4 hover:text-white focus-visible:outline-2"
        aria-describedby={position ? id + "-preview" : undefined}
        onPointerEnter={(e) => {
          if (e.pointerType === "mouse") show(e.currentTarget);
        }}
        onPointerLeave={(e) => {
          if (e.pointerType === "mouse") setPosition(null);
        }}
        onFocus={(e) => {
          if (e.currentTarget.matches(":focus-visible")) show(e.currentTarget);
        }}
        onBlur={() => setPosition(null)}
        onClick={(e) => show(e.currentTarget)}
      >
        {label}
      </button>
      {position && (
        <span
          id={id + "-preview"}
          role="tooltip"
          style={position}
          className={
            "pointer-events-none fixed z-50 block text-center text-sm leading-relaxed font-normal drop-shadow-xl " +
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
              <strong className="block text-[#efc578]">{entry.name}</strong>
              <span className="whitespace-pre-line">{entry.description}</span>
            </>
          )}
        </span>
      )}
    </>
  );
}
