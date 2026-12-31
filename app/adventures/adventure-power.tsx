import Image from "next/image";
import { Term } from "@/app/_components/guide-text/term";

export type AdventurePower = {
  id: string;
  name: string;
  effect: string;
};

export function PowerTerm({
  power,
  badge,
}: {
  power: AdventurePower;
  badge?: React.ReactNode;
}) {
  const src = `/lor/powers/${power.id}.webp`;
  const size = badge ? 28 : 36;
  return (
    <Term
      entry={{
        kind: "tooltipPower",
        id: power.id,
        name: power.name,
        description: power.effect,
        src,
      }}
      triggerClassName="flex min-h-11 cursor-help items-center gap-2.5 text-start text-[0.9375rem] font-bold leading-snug text-title hover:text-white focus-visible:outline-2 focus-visible:outline-accent"
      label={
        <>
          <Image src={src} alt="" width={size} height={size} unoptimized className="shrink-0" />
          <span className="flex flex-wrap items-center gap-2">
            {badge}
            <span className="underline decoration-dotted underline-offset-4">
              {power.name}
            </span>
          </span>
        </>
      }
    />
  );
}
