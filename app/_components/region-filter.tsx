"use client";
import { regionName } from "@/app/ui";
import { useUi } from "@/app/_components/locale";

import Image from "next/image";
import { regionIcons, regionLogo } from "../catalog";

type Props = {
  region: string;
  onChange: (region: string) => void;
  labelledBy?: string;
};

const regionNames = Object.keys(regionIcons);

export function RegionFilter({ region, onChange, labelledBy }: Props) {
  const { en, t } = useUi();
  return (
    <div
      role="group"
      aria-labelledby={labelledBy}
      aria-label={labelledBy ? undefined : t("regionFilter")}
      className="flex flex-wrap items-center gap-1.5"
    >
      <button
        type="button"
        aria-pressed={!region}
        onClick={() => onChange("")}
        className="filter-check inline-flex min-h-9 shrink-0 items-center justify-center rounded-[2px] border border-[#b9995c99] bg-[#131e3099] px-2.5 py-1 text-[0.8125rem] font-semibold tracking-tight text-muted transition-[background-color,border-color,color,box-shadow] duration-150 ease-out hover:border-highlight hover:bg-[#1e2f4db3] hover:text-parchment aria-pressed:border-highlight aria-pressed:bg-linear-to-b aria-pressed:from-[#324c7e] aria-pressed:to-[#182233] aria-pressed:text-accent aria-pressed:shadow-[inset_0_1px_0_#fff1be38,0_0_10px_#e6ac5b38] desktop:text-sm"
      >
        {t("all")}
      </button>

      {regionNames.map((name) => {
        const selected = region === name;
        const dimmed = Boolean(region) && !selected;
        return (
          <button
            key={name}
            type="button"
            data-region={name}
            aria-pressed={selected}
            onClick={() => onChange(selected ? "" : name)}
            className="group filter-check inline-flex min-h-9 shrink-0 items-center gap-1 rounded-[2px] border border-[#b9995c99] bg-[#131e3099] py-1 ps-1.5 pe-2 text-[0.8125rem] font-semibold tracking-tight whitespace-nowrap text-muted transition-[background-color,border-color,color,box-shadow] duration-150 ease-out hover:border-highlight hover:bg-[#1e2f4db3] hover:text-parchment aria-pressed:border-highlight aria-pressed:bg-linear-to-b aria-pressed:from-[#324c7e] aria-pressed:to-[#182233] aria-pressed:text-accent aria-pressed:shadow-[inset_0_1px_0_#fff1be38,0_0_10px_#e6ac5b38] desktop:text-sm"
          >
            <Image
              alt=""
              width={36}
              height={36}
              unoptimized
              src={regionLogo(regionIcons[name])}
              className={`size-[1.125rem] shrink-0 object-contain transition-[opacity,filter] duration-150 ease-out motion-safe:transition-[opacity,transform,filter] ${
                selected
                  ? "opacity-100 drop-shadow-[0_0_6px_#ffce6966] motion-safe:scale-105"
                  : dimmed
                    ? "opacity-65 group-hover:opacity-100 motion-safe:group-hover:scale-105"
                    : "opacity-90 group-hover:opacity-100 motion-safe:group-hover:scale-105"
              }`}
            />
            <span>{en ? regionName(name) : name}</span>
          </button>
        );
      })}
    </div>
  );
}
