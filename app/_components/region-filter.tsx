import { useRef } from "react";
import Image from "next/image";
import { regionIcons, regionLogo } from "../catalog";
import { Dialog } from "./dialog";

type Props = { region: string; onChange: (region: string) => void };

export function RegionFilter({ region, onChange }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button
        className="game-button grid size-11 shrink-0 place-items-center text-[#d7c29c] desktop:size-10"
        aria-label={region ? "지역 필터, " + region : "지역 필터"}
        onClick={() => ref.current?.showModal()}
      >
        {region ? (
          <Image
            alt=""
            width={48}
            height={48}
            className="h-auto w-7"
            src={regionLogo(regionIcons[region])}
            unoptimized
          />
        ) : (
          <svg viewBox="0 0 32 32">
            <path d="M1 6h17m6 0h7M21 2v9M1 16h5m6 0h19M9 12v9M1 26h17m6 0h7m-10-4v9" />
          </svg>
        )}
      </button>
      <Dialog ref={ref} title="지역 선택">
        <div className="grid grid-cols-2 gap-2">
          {["", ...Object.keys(regionIcons)].map((name) => (
            <button
              className="game-button grid min-h-11 grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-1.5 px-1.5 py-2 text-sm first:col-span-2 aria-pressed:border-current aria-pressed:text-[#ffce69] desktop:gap-2 desktop:px-2"
              key={name}
              type="submit"
              aria-pressed={region === name}
              onClick={() => onChange(name)}
            >
              {name ? (
                <Image
                  alt=""
                  width={128}
                  height={128}
                  className="size-5 object-contain"
                  src={regionLogo(regionIcons[name])}
                  unoptimized
                />
              ) : (
                <svg aria-hidden="true" className="size-5" viewBox="0 0 24 24">
                  <path d="M4 4h5v5H4zm11 0h5v5h-5zM4 15h5v5H4zm11 0h5v5h-5z" />
                </svg>
              )}
              <span className="text-start leading-tight wrap-anywhere break-keep">
                {name || "전체"}
              </span>
              <span aria-hidden="true" className="w-3">
                {region === name ? "✓" : ""}
              </span>
            </button>
          ))}
        </div>
      </Dialog>
    </>
  );
}
