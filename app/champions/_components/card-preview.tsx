"use client";
import Image from "next/image";
import { useState } from "react";
import type { Profile } from "@/content/guides/types";

export function CardPreview({
  preview,
  note,
}: {
  preview: Profile["preview"];
  note?: string;
}) {
  const [upgraded, setUpgraded] = useState(false);
  const card = preview[Number(upgraded)];
  return (
    <figure className="mx-auto w-full max-w-[272px]">
      <Image
        src={"/lor/cards/" + card.id + ".png"}
        width={680}
        height={1024}
        unoptimized
        loading="eager"
        className="mx-auto w-[calc(100%-1.25rem)] drop-shadow-[0_14px_24px_#0009]"
        alt={card.alt}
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
      {note && (
        <p className="mt-2 text-center text-xs text-[#c3bdb8]">{note}</p>
      )}
    </figure>
  );
}
