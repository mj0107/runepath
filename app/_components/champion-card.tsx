import { regionName } from "@/app/ui";
import { useUi } from "@/app/_components/locale";
import Link from "next/link";
import Image from "next/image";
import {
  championThumbnail,
  currentPatch,
  regionIcons,
  regionLogo,
  type Champion,
} from "../catalog";

import { publishedGuides } from "../published-guides";

const crops: Record<string, string> = {
  "01PZ040": "[transform:scale(1.23)_translateY(-8%)]",
  "06BC015": "scale-[1.18] origin-[50%_20%]",
  "07SH013": "scale-[1.18] origin-[50%_20%]",
  "01FR038": "scale-[1.14] origin-[50%_10%]",
};

function RegionIcons({ icons, eager }: { icons: string[]; eager: boolean }) {
  return (
    <span className="absolute end-[3%] bottom-1.5 grid gap-0.5">
      {icons.map((icon) => (
        <Image
          key={icon}
          loading={eager ? "eager" : "lazy"}
          unoptimized
          src={regionLogo(icon)}
          width={72}
          height={72}
          alt=""
          className="h-auto w-[clamp(18px,12cqw,24px)] drop-shadow-[0_2px_2px_#0009]"
        />
      ))}
    </span>
  );
}

type Props = {
  champion: Champion;
  eager: boolean;
  onSelect: (champion: Champion) => void;
};

export function ChampionCard({ champion, eager, onSelect }: Props) {
  const { en, t } = useUi();
  const {
    id,
    name,
    focus,
    region: primaryRegion,
    icons,
    releasePatch,
  } = champion;
  const regions = [
    primaryRegion,
    ...Object.keys(regionIcons).filter(
      (name) => name !== primaryRegion && icons.includes(regionIcons[name]),
    ),
  ];
  const region = regions.map((n) => (en ? regionName(n) : n)).join(" / ");
  const className =
    "group card-frame relative isolate block aspect-[5/4] w-full min-w-0 overflow-clip border border-transparent bg-linear-to-b from-[#ffe2a7] via-[#815d20] via-70% to-[#503500] focus-visible:outline-none @container";
  const label =
    name +
    t("guideSuffix") +
    region +
    (releasePatch === currentPatch ? t("newSuffix") : "");
  const content = (
    <>
      <picture className="absolute inset-0 -z-10 before:absolute before:inset-[.6%] before:rounded-[2%] before:bg-[#101927]">
        <source
          srcSet={`${championThumbnail(id, 240)} 1x, ${championThumbnail(id, 400)} 2x`}
        />
        <Image
          alt=""
          src={championThumbnail(id, 640)}
          unoptimized
          fill
          loading={eager ? "eager" : "lazy"}
          className={`object-cover brightness-[1.09] saturate-[.93] outline outline-offset-[-1px] outline-white/10 [clip-path:inset(.6%_round_2%)] ${crops[id] ?? ""}`}
          style={{ objectPosition: focus + "% center" }}
        />
      </picture>
      <span className="absolute inset-x-[1%] bottom-[1%] flex min-h-[40%] flex-col items-start justify-center gap-0.5 bg-[#100c08d9] py-1.5 ps-[5%] pe-[17%] text-start text-shadow-[0_1px_3px_#140a02]">
        <strong
          className={`leading-tight break-keep text-[#f4bf51] ${name.length > 8 ? "text-[clamp(0.75rem,7.4cqw,0.9375rem)]" : "text-[clamp(0.875rem,8.4cqw,1.0625rem)]"}`}
        >
          {name}
        </strong>
        <span className="text-[0.8125rem] leading-tight font-semibold">
          {regions.map((name, index) => (
            <span key={name} className="inline-block">
              {en ? regionName(name) : name}
              {index < regions.length - 1 && " /\u00a0"}
            </span>
          ))}
        </span>
        <RegionIcons
          icons={regions.map((name) => regionIcons[name])}
          eager={eager}
        />
      </span>
      {releasePatch === currentPatch && (
        <span className="absolute top-0 left-1/2 z-10 -translate-x-1/2 rounded-b-[5px] border border-[#fac65e] bg-[#211b1b] px-[5%] py-[1%] text-xs leading-tight font-bold tracking-[.12em] text-[#ffdc88]">
          NEW
        </span>
      )}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-[.55%] rounded-[2%] border border-[#191326c9] shadow-[inset_0_0_18px_#280f1355] transition-[border-color,box-shadow] duration-150 ease-out group-hover:border-accent group-hover:shadow-[inset_0_0_12px_#ffac39] group-focus-visible:border-[3px] group-focus-visible:border-title group-focus-visible:shadow-[inset_0_0_0_2px_#0b1420]"
      />
    </>
  );
  const slug = publishedGuides[id];
  return slug ? (
    <Link
      href={`${en ? "/en" : ""}/champions/${slug}`}
      className={className}
      aria-label={label}
    >
      {content}
    </Link>
  ) : (
    <button
      type="button"
      className={className}
      aria-label={label}
      onClick={() => onSelect(champion)}
    >
      {content}
    </button>
  );
}
