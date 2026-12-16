"use client";
import { GuideText } from "./guide-text";
import Image from "next/image";
import { useState } from "react";
import type { Profile, Sky } from "@/content/guides/types";

export function Constellation({
  sky,
  slug,
  viewport,
}: {
  sky: Sky;
  slug: string;
  viewport: Profile["viewport"];
}) {
  const { powers, positions, bonus } = sky;
  const stars = [...powers.map(([, name, effect]) => [name, effect]), ...bonus];
  const [left, top, width, height] = viewport;
  const wide = width > height * 1.5;
  const [selected, select] = useState(0);
  return (
    <div
      className={
        wide ? "grid gap-5" : "grid items-center gap-5 md:grid-cols-[1.2fr_1fr]"
      }
    >
      <div
        style={{ aspectRatio: width + "/" + height }}
        className="relative overflow-hidden border border-[#af8b544d] bg-[radial-gradient(ellipse_at_bottom,#51132c,#170f21_75%)]"
      >
        <Image
          src={`/lor/constellations/${slug}.png`}
          alt=""
          unoptimized
          width={2048}
          height={1024}
          className="absolute max-w-none opacity-80"
          style={{
            left: (-100 * left) / width + "%",
            top: (100 * (top - 1024)) / height + "%",
            width: 204800 / width + "%",
          }}
        />
        {positions.map(([x, y], i) => (
          <button
            key={i}
            style={{
              left: (100 * (x - left)) / width + "%",
              top: (100 * (top - y)) / height + "%",
              width: wide ? "clamp(22px,5%,44px)" : "9%",
            }}
            aria-label={(i < powers.length ? i + 1 + "성 " : "") + stars[i][0]}
            aria-pressed={i === selected}
            onClick={() => select(i)}
            className="group absolute grid aspect-square min-h-6 min-w-6 -translate-1/2 place-items-center rounded-full"
          >
            {i < powers.length ? (
              <span className="grid size-full place-items-center rounded-full border border-[#ffdc86] bg-[#251621] text-sm font-bold text-[#ffdf94] shadow-[0_0_12px_#ffc456] group-aria-pressed:bg-[#ffda86] group-aria-pressed:text-black group-aria-pressed:ring-2 group-aria-pressed:ring-white">
                {i + 1}
              </span>
            ) : (
              <span
                className={`size-1/3 rotate-45 border border-white shadow-[0_0_12px_white] group-aria-pressed:outline-2 group-aria-pressed:outline-offset-4 group-aria-pressed:outline-white ${i > 10 ? "bg-sky-300" : "bg-amber-200"}`}
              />
            )}
          </button>
        ))}
      </div>
      <div className={wide ? "md:grid md:grid-cols-2 md:gap-x-8" : ""}>
        <p className="mb-4 text-sm text-[#c7bdaf]">
          별을 선택하면 해당 능력을 확인할 수 있습니다.
        </p>
        <div className="grid grid-cols-6 gap-1">
          {powers.map(([id, name], i) => (
            <button
              key={id}
              onClick={() => select(i)}
              aria-pressed={selected === i}
              aria-label={name + " 효과"}
              className="border-b-2 border-transparent pb-2 text-xs text-[#c3b9af] aria-pressed:border-[#ffcd72] aria-pressed:text-[#ffcd72]"
            >
              <Image
                src={"/lor/powers/" + id + ".png"}
                alt=""
                unoptimized
                width={54}
                height={54}
                className="mx-auto mb-1"
              />
              {i + 1}성
            </button>
          ))}
        </div>
        <div
          aria-live="polite"
          className={
            wide
              ? "mt-5 min-h-36 md:col-start-2 md:row-span-2 md:row-start-1 md:mt-0"
              : "mt-5 min-h-36"
          }
        >
          <p className="text-sm text-[#d6ad66]">
            {selected < powers.length
              ? selected + 1 + "성 능력"
              : selected < 11
                ? "추가 별"
                : "천체 보너스"}
          </p>
          <h3 className="mt-1 text-xl font-bold text-[#ffe2aa]">
            <GuideText text={stars[selected][0]} />
          </h3>
          <p className="mt-3 whitespace-pre-line">
            <GuideText text={stars[selected][1]} />
          </p>
          {selected >= powers.length && (
            <span className="mt-2 block text-xs text-[#c3bdb8]">
              보조 노드 정보 / LoR 위키
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
