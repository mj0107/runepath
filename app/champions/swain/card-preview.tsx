"use client";
import Image from "next/image";
import { useState } from "react";
import { cardText } from "@/content/guides/swain/game-data";

export function CardPreview() {
  const [upgraded, setUpgraded] = useState(false);
  return (
    <figure className="mx-auto w-full max-w-[272px]">
      <Image
        src={upgraded ? "/lor/cards/02NX007T2.png" : "/lor/cards/02NX007.png"}
        width={680}
        height={1024}
        unoptimized
        loading="eager"
        className="mx-auto w-[calc(100%-1.25rem)] drop-shadow-[0_14px_24px_#0009]"
        alt={cardText[Number(upgraded)]}
      />
      <figcaption className="mt-3 flex justify-center gap-1.5 text-sm">
        {["기본 카드", "레벨 업"].map((label, i) => (
          <button
            key={label}
            aria-pressed={upgraded === Boolean(i)}
            onClick={() => setUpgraded(Boolean(i))}
            className="min-h-10 flex-1 border-b border-[#83745566] text-[#bdb7af] aria-pressed:border-[#ffd483] aria-pressed:bg-linear-to-t aria-pressed:from-[#dba55122] aria-pressed:text-[#ffda91]"
          >
            {label}
          </button>
        ))}
      </figcaption>
    </figure>
  );
}
