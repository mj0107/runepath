"use client";
import { GuideText } from "./guide-text";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { ReactNode } from "react";
import type { Build } from "@/content/guides/types";
import { relics } from "@/content/glossary/relics";
import {
  rarityLabels,
  rarityOrder,
  rarityTextColors,
  type RelicRarity,
} from "@/app/relics/helpers";

const shortRarityLabels: Record<RelicRarity, string> = {
  Epic: "서사",
  Rare: "희귀",
  Common: "일반",
};

function summarizeBuildRarities(slots: Build["slots"]) {
  const counts: Record<RelicRarity, number> = {
    Epic: 0,
    Rare: 0,
    Common: 0,
  };
  for (const id of slots) {
    const rarity = relics[id].rarity as RelicRarity;
    counts[rarity] += 1;
  }
  return rarityOrder
    .filter((rarity) => counts[rarity] > 0)
    .map((rarity) => [rarity, counts[rarity]] as const);
}

export function RelicBuilds({
  links,
  builds,
  cardId,
}: {
  links: ReactNode[];
  builds: readonly Build[];
  cardId: string;
}) {
  const [index, setIndex] = useState(0);
  const build = builds[index];
  return (
    <>
      <div
        role="group"
        aria-label="추천 유물 조합"
        className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,13rem),1fr))] gap-2.5"
      >
        {builds.map(({ title, id, slots, rune }, i) => {
          const summary = summarizeBuildRarities(slots);
          return (
            <button
              key={id}
              type="button"
              className="game-button flex min-h-16 min-w-0 flex-col items-center justify-center gap-1 px-3 py-3 text-base aria-pressed:border-[#fcd57e] aria-pressed:text-[#ffdc90] aria-pressed:inset-ring aria-pressed:inset-ring-[#fcd57e]"
              aria-pressed={i === index}
              onClick={() => setIndex(i)}
            >
              <span className="leading-snug font-bold text-balance break-keep [overflow-wrap:anywhere]">
                {title}
              </span>
              <span className="inline-flex flex-wrap items-center justify-center gap-x-1.5 text-sm font-medium tabular-nums">
                {summary.map(([rarity, count], j) => (
                  <span
                    key={rarity}
                    className="inline-flex items-center gap-1.5"
                  >
                    {j > 0 && (
                      <span aria-hidden="true" className="text-muted">
                        ·
                      </span>
                    )}
                    <span className={rarityTextColors[rarity]}>
                      {shortRarityLabels[rarity]} {count}
                    </span>
                  </span>
                ))}
                {rune && (
                  <span className="inline-flex items-center gap-1.5">
                    <span aria-hidden="true" className="text-muted">
                      ·
                    </span>
                    <span
                      className={
                        rune.required ? "text-[#ffdc90]" : "text-[#c9d8e4]"
                      }
                    >
                      {rune.required ? "룬 필수" : "룬"}
                    </span>
                  </span>
                )}
              </span>
            </button>
          );
        })}
      </div>
      <div aria-live="polite">
        <div className="mt-6 flex items-center bg-[radial-gradient(ellipse_at_left,#19394f88,transparent_72%)]">
          <Image
            src={`/lor/cards/${cardId}.png`}
            width={680}
            height={1024}
            alt=""
            unoptimized
            className="hidden w-[31%] md:block"
          />
          <ul className="relative min-w-0 flex-1 divide-y divide-[#d3af6e33] md:-ms-9">
            {build.slots.map((id, slot) => {
              const { name, effect, rarity } = relics[id];
              const rarityKey = rarity as RelicRarity;
              return (
                <li className="flex items-center gap-3 py-4" key={slot}>
                  <Image
                    width={88}
                    height={88}
                    unoptimized
                    src={"/lor/relics/" + id + ".png"}
                    alt=""
                    className="w-16 shrink-0 md:w-20"
                  />
                  <div className="min-w-0">
                    <h3 className="font-bold text-[#fff0d6]">
                      <Link
                        href={`/relics?relic=${id}`}
                        title="이 유물을 쓰는 챔피언 보기"
                        className="underline decoration-dotted decoration-[#cfac72aa] underline-offset-4 hover:text-[#ffdc90] hover:decoration-solid"
                      >
                        {name}
                      </Link>{" "}
                      <span
                        className={`ms-1 text-sm ${rarityTextColors[rarityKey]}`}
                      >
                        {rarityLabels[rarityKey]}
                      </span>
                    </h3>
                    <p className="mt-1 text-base leading-relaxed whitespace-pre-line text-copy">
                      <GuideText text={effect} preferKeywords />
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
        {build.rune && (
          <div className="mt-5 rounded border border-[#d3af6e44] bg-[#19394f33] px-4 py-3.5">
            <div className="flex items-center gap-2 text-xs font-bold tracking-wide">
              <span className="text-[#c7bdaf]">추천 룬</span>
              <span
                className={
                  build.rune.required
                    ? "rounded border border-[#fcd57e66] bg-[#fcd57e18] px-1.5 py-0.5 text-[#ffdc90]"
                    : "rounded border border-[#8eb2cf55] bg-[#19394f66] px-1.5 py-0.5 text-[#c9d8e4]"
                }
              >
                {build.rune.required ? "필수" : "권장"}
              </span>
            </div>
            <div className="mt-2.5 flex items-center gap-3">
              <Image
                width={64}
                height={64}
                unoptimized
                src={"/lor/powers/" + build.rune.id + ".png"}
                alt=""
                className="w-12 shrink-0 md:w-14"
              />
              <div className="min-w-0">
                <h3 className="font-bold text-[#fff0d6]">{build.rune.name}</h3>
                <p className="mt-1 text-base leading-relaxed whitespace-pre-line text-copy">
                  <GuideText text={build.rune.effect} preferKeywords />
                </p>
              </div>
            </div>
          </div>
        )}
        <p className="mt-5 border-s-2 border-[#c49a56] bg-[#d6ad6610] px-5 py-4">
          <strong className="block text-[#ffe3ab]">
            <GuideText text={build.condition} />
          </strong>
          <GuideText text={build.tip} />
        </p>
        {links[index]}
      </div>
    </>
  );
}
