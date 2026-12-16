"use client";
import { GuideText } from "./guide-text";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { ReactNode } from "react";
import type { Build } from "@/content/guides/types";
import { relics } from "@/content/glossary/relics";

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
      <div className="flex flex-wrap gap-2">
        {builds.map(({ title, id }, i) => (
          <button
            key={id}
            className="game-button min-h-11 flex-auto px-3 py-2 text-sm aria-pressed:border-[#fcd57e] aria-pressed:text-[#ffdc90] aria-pressed:inset-ring aria-pressed:inset-ring-[#fcd57e]"
            aria-pressed={i === index}
            onClick={() => setIndex(i)}
          >
            {title}
          </button>
        ))}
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
                        className={`ms-1 text-xs ${rarity === "Epic" ? "text-fuchsia-300" : rarity === "Rare" ? "text-sky-300" : "text-emerald-300"}`}
                      >
                        {rarity === "Epic"
                          ? "서사급"
                          : rarity === "Rare"
                            ? "희귀급"
                            : "일반급"}
                      </span>
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed whitespace-pre-line text-[#ccc9ca]">
                      <GuideText text={effect} />
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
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
