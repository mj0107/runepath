"use client";
import { GuideText } from "./guide-text";
import Image from "next/image";
import { useState } from "react";
import type { ReactNode } from "react";
import { builds } from "@/content/guides/swain/guide";
import { relics } from "@/content/glossary/relics";

export function RelicBuilds({ links }: { links: ReactNode[] }) {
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
            src="/lor/cards/02NX007.png"
            width={680}
            height={1024}
            alt=""
            unoptimized
            className="hidden w-[31%] md:block"
          />
          <ul className="relative flex-1 divide-y divide-[#d3af6e33] md:-ms-9">
            {build.slots.map((id, slot) => {
              const { name, effect, epic } = relics[id];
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
                  <div>
                    <h3 className="font-bold text-[#fff0d6]">
                      {name}{" "}
                      <span
                        className={`ms-1 text-xs ${epic ? "text-fuchsia-300" : "text-sky-300"}`}
                      >
                        {epic ? "서사급" : "희귀급"}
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
