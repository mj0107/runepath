"use client";

import Image from "next/image";
import { Term } from "@/app/_components/guide-text/term";
import { useUi } from "@/app/_components/locale";
import enRelics from "@/content/glossary/en/relics.json";
import { relics, relicThumbnail } from "@/content/glossary/relics";

const koRelicMap = relics as Record<
  string,
  { name: string; effect: string; rarity: string }
>;
const enRelicMap = enRelics as Record<
  string,
  { name: string; effect: string; rarity: string }
>;

const rarityBorder: Record<string, string> = {
  Epic: "border-[#c78dff66] hover:border-[#d8abff]",
  Rare: "border-[#6fa8dc66] hover:border-[#9bc8f0]",
  Common: "border-[#8fb8a055] hover:border-[#b7d6c3]",
};

export function RelicChip({
  id,
  size = "sm",
}: {
  id: string;
  size?: "sm" | "md";
}) {
  const { en } = useUi();
  const data = (en ? enRelicMap : koRelicMap)[id];
  if (!data) return null;

  const src = relicThumbnail(id);
  const iconPx = size === "md" ? 28 : 24;

  return (
    <Term
      entry={{
        kind: "relic",
        id,
        name: data.name,
        description: data.effect,
        src,
      }}
      triggerClassName={`inline-flex min-h-10 items-center gap-2 rounded-[2px] border bg-[#121a28e6] px-2.5 py-1.5 text-start text-sm font-medium text-parchment transition-colors duration-150 ease-out hover:bg-[#1c2940] hover:text-title focus-visible:outline-2 ${rarityBorder[data.rarity] ?? "border-ornament/40"}`}
      label={
        <>
          <Image
            src={src}
            alt=""
            width={iconPx}
            height={iconPx}
            unoptimized
            className={`${size === "md" ? "size-7" : "size-6"} shrink-0 object-contain`}
          />
          <span className="leading-snug">{data.name}</span>
        </>
      }
    />
  );
}
