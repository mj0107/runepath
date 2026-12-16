"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { regionIcons, regionLogo } from "../catalog";

type Props = { region: string; onChange: (region: string) => void };

const regionNames = Object.keys(regionIcons);

export function RegionFilter({ region, onChange }: Props) {
  const [preview, setPreview] = useState("");
  const [edges, setEdges] = useState({ start: false, end: false });
  const scrollerRef = useRef<HTMLDivElement>(null);
  const activeLabel = preview || region || "전체 지역";

  const updateEdges = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const start = el.scrollLeft > 2;
    const end = el.scrollLeft + el.clientWidth < el.scrollWidth - 2;
    setEdges((prev) =>
      prev.start === start && prev.end === end ? prev : { start, end },
    );
  }, []);

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const observer = new ResizeObserver(updateEdges);
    observer.observe(el);
    return () => observer.disconnect();
  }, [updateEdges]);

  return (
    <div className="flex items-center gap-3">
      <div className="relative min-w-0 flex-1">
        <div
          ref={scrollerRef}
          role="group"
          aria-label="지역 필터"
          onScroll={updateEdges}
          className="-mx-1 flex items-center gap-1 overflow-x-auto px-1 py-1.5 [scrollbar-width:none] desktop:gap-1.5 [&::-webkit-scrollbar]:hidden"
        >
          <button
            type="button"
            aria-pressed={!region}
            onClick={() => onChange("")}
            onPointerEnter={(e) => {
              if (e.pointerType === "mouse") setPreview("전체 지역");
            }}
            onPointerLeave={(e) => {
              if (e.pointerType === "mouse") setPreview("");
            }}
            onFocus={() => setPreview("전체 지역")}
            onBlur={() => setPreview("")}
            className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-[2px] border border-[#b9995c99] bg-[#131e3099] px-3 py-1.5 text-xs font-semibold tracking-tight text-[#cfc7b8] transition-[background-color,border-color,color,box-shadow] duration-150 ease-out hover:border-[#f0ca80] hover:bg-[#1e2f4db3] hover:text-[#efe4cd] aria-pressed:border-[#f0ca80] aria-pressed:bg-linear-to-b aria-pressed:from-[#324c7e] aria-pressed:to-[#182233] aria-pressed:text-[#ffdd8b] aria-pressed:shadow-[inset_0_1px_0_#fff1be38,0_0_10px_#e6ac5b38] desktop:min-h-9 desktop:px-2.5 desktop:text-[0.8125rem]"
          >
            전체
          </button>

          <span
            aria-hidden="true"
            className="mx-0.5 h-5 w-px shrink-0 bg-[#b9995c38]"
          />

          {regionNames.map((name) => {
            const selected = region === name;
            const dimmed = Boolean(region) && !selected;
            return (
              <button
                key={name}
                type="button"
                title={name}
                aria-label={name}
                aria-pressed={selected}
                onClick={() => onChange(selected ? "" : name)}
                onPointerEnter={(e) => {
                  if (e.pointerType === "mouse") setPreview(name);
                }}
                onPointerLeave={(e) => {
                  if (e.pointerType === "mouse") setPreview("");
                }}
                onFocus={() => setPreview(name)}
                onBlur={() => setPreview("")}
                className={`group relative grid size-11 shrink-0 place-items-center rounded-[2px] border transition-[background-color,border-color,box-shadow] duration-150 ease-out desktop:size-9 ${
                  selected
                    ? "border-[#f0ca80] bg-linear-to-b from-[#324c7e] to-[#182233] shadow-[inset_0_1px_0_#fff1be38,0_0_10px_#e6ac5b40]"
                    : "border-transparent bg-transparent hover:border-[#b9995c66] hover:bg-[#1b2b4688]"
                }`}
              >
                <Image
                  alt=""
                  width={48}
                  height={48}
                  unoptimized
                  src={regionLogo(regionIcons[name])}
                  className={`size-6 object-contain transition-[opacity,filter] duration-150 ease-out motion-safe:transition-[opacity,transform,filter] ${
                    selected
                      ? "opacity-100 drop-shadow-[0_0_6px_#ffce6966] motion-safe:scale-105"
                      : dimmed
                        ? "opacity-45 group-hover:opacity-100 motion-safe:group-hover:scale-105"
                        : "opacity-80 group-hover:opacity-100 motion-safe:group-hover:scale-105"
                  }`}
                />
                {selected && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-1.5 bottom-0.5 h-[2px] rounded-full bg-[#ffce69]"
                  />
                )}
              </button>
            );
          })}
        </div>
        {edges.start && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 start-0 w-6 bg-linear-to-r from-[#0a121d] to-transparent"
          />
        )}
        {edges.end && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 end-0 w-6 bg-linear-to-l from-[#0a121d] to-transparent"
          />
        )}
      </div>

      <span
        aria-hidden="true"
        className={`hidden shrink-0 text-xs font-medium tracking-tight transition-colors duration-150 ease-out desktop:inline ${
          preview || region ? "text-[#f0ca80]" : "text-[#9d9689]"
        }`}
      >
        {activeLabel}
      </span>
    </div>
  );
}
