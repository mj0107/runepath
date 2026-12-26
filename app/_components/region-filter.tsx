"use client";
import { regionName } from "@/app/ui";
import { useUi } from "@/app/_components/locale";

import Image from "next/image";
import { regionIcons, regionLogo } from "../catalog";

type Props = {
  region: string;
  onChange: (region: string) => void;
  labelledBy?: string;
  disabledRegions?: ReadonlySet<string>;
};

const regionNames = Object.keys(regionIcons);

export function RegionFilter({
  region,
  onChange,
  labelledBy,
  disabledRegions,
}: Props) {
  const { en, t } = useUi();
  const emptyLabel = en ? "No guides yet" : "등록된 공략 없음";

  return (
    <div
      role="group"
      aria-labelledby={labelledBy}
      aria-label={labelledBy ? undefined : t("regionFilter")}
      className="grid grid-cols-6 gap-1.5 sm:flex sm:flex-wrap sm:items-center"
    >
      <button
        type="button"
        aria-pressed={!region}
        onClick={() => onChange("")}
        className="filter-check hidden min-h-9 shrink-0 items-center justify-center rounded-[2px] border border-[#b9995c99] bg-[#131e3099] px-2.5 py-1 text-[0.8125rem] font-semibold tracking-tight text-muted transition-[background-color,border-color,color,box-shadow] duration-150 ease-out hover:border-highlight hover:bg-[#1e2f4db3] hover:text-parchment aria-pressed:border-highlight aria-pressed:bg-linear-to-b aria-pressed:from-[#324c7e] aria-pressed:to-[#182233] aria-pressed:text-accent aria-pressed:shadow-[inset_0_1px_0_#fff1be38,0_0_10px_#e6ac5b38] sm:inline-flex desktop:text-sm"
      >
        {t("all")}
      </button>

      {regionNames.map((name) => {
        const disabled = Boolean(disabledRegions?.has(name));
        const selected = !disabled && region === name;
        const dimmed = !disabled && Boolean(region) && !selected;
        const label = en ? regionName(name) : name;
        return (
          <button
            key={name}
            type="button"
            data-region={name}
            disabled={disabled}
            title={disabled ? `${label} / ${emptyLabel}` : label}
            aria-label={disabled ? `${label} (${emptyLabel})` : undefined}
            aria-pressed={disabled ? undefined : selected}
            onClick={() => !disabled && onChange(selected ? "" : name)}
            className="group filter-check inline-flex min-h-11 w-full shrink-0 items-center justify-center gap-1 rounded-[2px] border border-[#b9995c99] bg-[#131e3099] p-1 text-[0.8125rem] font-semibold tracking-tight whitespace-nowrap text-muted transition-[background-color,border-color,color,box-shadow] duration-150 ease-out hover:border-highlight hover:bg-[#1e2f4db3] hover:text-parchment disabled:cursor-not-allowed disabled:opacity-35 disabled:grayscale disabled:hover:border-[#b9995c99] disabled:hover:bg-[#131e3099] disabled:hover:text-muted aria-pressed:border-highlight aria-pressed:bg-linear-to-b aria-pressed:from-[#324c7e] aria-pressed:to-[#182233] aria-pressed:text-accent aria-pressed:shadow-[inset_0_1px_0_#fff1be38,0_0_10px_#e6ac5b38] sm:min-h-9 sm:w-auto sm:py-1 sm:ps-1.5 sm:pe-2 desktop:text-sm"
          >
            <Image
              alt=""
              width={36}
              height={36}
              unoptimized
              src={regionLogo(regionIcons[name])}
              className={`size-6 shrink-0 object-contain transition-[opacity,filter] duration-150 ease-out motion-safe:transition-[opacity,transform,filter] sm:size-[1.125rem] ${
                selected
                  ? "opacity-100 drop-shadow-[0_0_6px_#ffce6966] motion-safe:scale-105"
                  : dimmed
                    ? "opacity-65 group-hover:opacity-100 motion-safe:group-hover:scale-105"
                    : "opacity-90 group-hover:opacity-100 motion-safe:group-hover:scale-105"
              }`}
            />
            <span className="sr-only sm:not-sr-only">{label}</span>
          </button>
        );
      })}
    </div>
  );
}
