"use client";
import { useUi } from "@/app/_components/locale";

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
  const { en, t } = useUi();
  const [index, setIndex] = useState(0);
  const card = preview[index];
  return (
    <figure className="mx-auto w-full max-w-[272px]">
      <Image
        src={"/lor/cards/" + (en ? "en/" : "") + card.id + ".webp"}
        width={680}
        height={1024}
        unoptimized
        loading="eager"
        className="mx-auto w-[calc(100%-1.25rem)] drop-shadow-[0_14px_24px_#0009]"
        alt={card.alt}
      />
      <figcaption className="mt-3 flex justify-center gap-1.5 text-sm">
        {preview.map(({ label, id }, i) => (
          <button
            key={id}
            type="button"
            aria-pressed={index === i}
            onClick={() => setIndex(i)}
            className="selection-line min-h-10 flex-1 border-b border-edge/70 font-semibold text-muted transition-colors duration-150 ease-out hover:border-highlight hover:text-title aria-pressed:border-[#ffd483] aria-pressed:bg-linear-to-t aria-pressed:from-[#dba55122] aria-pressed:text-[#ffda91]"
          >
            {label ?? [t("baseCard"), t("levelUp"), t("ascended")][i]}
          </button>
        ))}
      </figcaption>
      {note && (
        <p className="mt-2 text-center text-[0.8125rem] text-muted">{note}</p>
      )}
    </figure>
  );
}
