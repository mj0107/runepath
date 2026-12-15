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
              className="game-button px-0.5 py-3 text-sm aria-pressed:border-current aria-pressed:text-[#ffce69] desktop:px-3"
              key={name}
              aria-pressed={region === name}
              onClick={() => onChange(name)}
            >
              {region === name && <span aria-hidden>✓ </span>}
              {name || "전체"}
            </button>
          ))}
        </div>
      </Dialog>
    </>
  );
}
