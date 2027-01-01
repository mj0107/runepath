"use client";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { useUi } from "@/app/_components/locale";
import { regionName } from "@/app/ui";
import { regionIcons } from "@/app/catalog";
import {
  getConstellationCurrencyHref,
  type ConstellationCurrencyKey,
} from "@/content/adventures";

import { ConstellationMap } from "./constellation-map";
import { EffectText } from "@/app/_components/guide-text/keyword-icon";
import { GuideText, useSelectedStar } from "./guide-text";
import { resourceIcons } from "@/app/resource-icons";
import Image from "next/image";
import type { Profile, Sky } from "@/content/guides/types";

const currencyNames = {
  championFragments: "Champion fragments",
  fragments: "Fragments",
  starCrystals: "Star crystals",
  novaCrystals: "Nova crystals",
  gemstones: "Gemstones",
};
const currencies = {
  championFragments: {
    name: "전용 파편",
    icon: resourceIcons.fragments.Champion_Fragment,
  },
  fragments: { name: "파편", icon: resourceIcons.fragments.Wild_Fragment },
  starCrystals: {
    name: "별 수정",
    icon: resourceIcons.constellation.Star_Crystal,
  },
  novaCrystals: {
    name: "노바 수정",
    icon: resourceIcons.constellation.Nova_Crystal,
  },
  gemstones: { name: "보석", icon: resourceIcons.constellation.Gemstone },
} as const;

function UnlockCost({
  cost,
  region,
  slug,
}: {
  cost: Sky["nodes"][number]["cost"];
  region: string;
  slug: string;
}) {
  const { en, t } = useUi();
  const regionKo =
    Object.keys(regionIcons).find((key) => regionIcons[key] === region) ??
    region;
  const regionEn = regionName(region);
  const regionDisplay = en ? regionEn : regionKo;

  return (
    <div className="@container mt-4 flex flex-wrap items-center gap-3 border-t border-[#d6ad6633] pt-3 text-sm">
      <span className="text-muted">{t("cost")}</span>
      {(Object.keys(currencies) as ConstellationCurrencyKey[]).map((key) => {
        if (cost[key] === undefined) return null;
        const label = en ? currencyNames[key] : currencies[key].name;
        const href = getConstellationCurrencyHref(key, region, slug, en);
        const content = (
          <>
            <Image
              unoptimized
              src={currencies[key].icon}
              width={24}
              height={24}
              alt=""
              className="size-6 object-contain"
            />
            <span className="sr-only @[310px]:not-sr-only">{label}</span>{" "}
            <b className="tabular-nums">{cost[key]}</b>
          </>
        );

        if (!href) {
          return (
            <span
              key={key}
              title={label}
              className="inline-flex min-h-9 items-center gap-1 px-1 whitespace-nowrap text-[#ffe2aa]"
            >
              {content}
            </span>
          );
        }

        const isRegional =
          key === "starCrystals" ||
          key === "novaCrystals" ||
          key === "gemstones";
        const linkTitle = isRegional
          ? en
            ? `Find ${regionDisplay} ${label} sources on the world map`
            : `월드맵에서 ${regionDisplay} ${label} 획득처 보기`
          : en
            ? `Find ${label} sources on the world map`
            : `월드맵에서 ${label} 획득처 보기`;

        return (
          <Link
            key={key}
            href={href}
            title={linkTitle}
            aria-label={`${label} ${cost[key]} / ${linkTitle}`}
            className="inline-flex min-h-9 items-center gap-1 rounded-[2px] px-1 whitespace-nowrap text-[#ffe2aa] underline decoration-ornament underline-offset-4 transition-colors hover:bg-white/5 hover:text-title hover:decoration-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            {content}
          </Link>
        );
      })}
    </div>
  );
}

export function Constellation({
  sky,
  slug,
  viewport,
  region,
}: {
  sky: Sky;
  slug: string;
  viewport: Profile["viewport"];
  region: string;
}) {
  const { en, t } = useUi();
  const { powers, nodes } = sky;
  const bounds: Profile["viewport"] = sky.reference
    ? [0, sky.height, sky.width, sky.height]
    : viewport;
  const [, , width, height] = bounds;
  const wide = width > height * 1.5;
  const [selected, select] = useSelectedStar();
  const node = nodes[selected];
  const heading = useRef<HTMLHeadingElement>(null);
  const description = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    let frame = 0;
    function showBonus() {
      cancelAnimationFrame(frame);
      const hash = window.location.hash;
      if (!hash.startsWith("#bonus-")) return;
      const index = nodes.findIndex(
        (item) => "key" in item && hash === "#bonus-" + encodeURIComponent(item.key),
      );
      if (index < 0) return;
      select(index);
      frame = requestAnimationFrame(() => {
        heading.current?.focus({ preventScroll: true });
        document.getElementById("constellation")?.scrollIntoView({ behavior: "instant" });
        // 좁은 화면에서는 효과까지 보이는 만큼만 지도를 위로 밀어 올린다.
        description.current?.scrollIntoView({ block: "nearest", behavior: "instant" });
      });
    }
    showBonus();
    window.addEventListener("hashchange", showBonus);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", showBonus);
    };
  }, [nodes, select]);

  return (
    <div
      className={
        wide
          ? "grid grid-cols-1 gap-5"
          : "grid grid-cols-1 items-start gap-5 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]"
      }
    >
      <ConstellationMap
        sky={sky}
        slug={slug}
        viewport={bounds}
        selected={selected}
        select={select}
      />
      <div
        className={
          wide ? "min-w-0 md:grid md:grid-cols-2 md:gap-x-8" : "min-w-0"
        }
      >
        <p className="mb-4 text-sm text-muted">{t("starHint")}</p>
        <div
          className="grid gap-1"
          style={{
            gridTemplateColumns: `repeat(${powers.length}, minmax(0,1fr))`,
          }}
        >
          {powers.map(([id, name], i) => (
            <button
              key={id}
              type="button"
              onClick={() => select(i)}
              aria-pressed={selected === i}
              aria-label={en ? `${i + 1}★ ${name}` : `${i + 1}성 ${name} 효과`}
              className="border-b-2 border-transparent pb-2 text-[0.8125rem] font-semibold text-muted transition-colors duration-150 ease-out hover:text-title aria-pressed:border-[#ffcd72] aria-pressed:text-[#ffcd72]"
            >
              <Image
                src={"/lor/powers/" + id + ".webp"}
                alt=""
                unoptimized
                width={54}
                height={54}
                className="mx-auto mb-1"
              />
              {i + 1}
              {t("star")}
            </button>
          ))}
        </div>
        {nodes.length > powers.length && (
          <label className="mt-3 flex flex-wrap items-center gap-2 text-sm font-semibold text-[#e6c78c]">
            {t("bonusNodes")}
            <span className="relative min-w-0 flex-1">
              <select
                className="min-h-11 w-full appearance-none rounded-[2px] border border-edge bg-[#181822] py-2 ps-3 pe-8 text-base font-semibold text-[#eee4d4] transition-colors hover:border-highlight focus:border-highlight sm:min-h-10 sm:py-1.5 sm:text-sm"
                value={selected < powers.length ? "" : selected}
                onChange={(e) => select(Number(e.target.value))}
              >
                <option
                  value=""
                  disabled
                  className="bg-[#181822] text-[#eee4d4]"
                >
                  {t("select")}
                </option>
                {nodes.map(
                  (n, i) =>
                    i >= powers.length && (
                      <option
                        key={i}
                        value={i}
                        className="bg-[#181822] text-[#eee4d4]"
                      >
                        {i + 1 - powers.length}. {n.name}
                      </option>
                    ),
                )}
              </select>
              <svg
                aria-hidden="true"
                viewBox="0 0 16 16"
                fill="none"
                className="pointer-events-none absolute end-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ornament"
              >
                <path
                  d="m4 6 4 4 4-4"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </label>
        )}
        <div
          className={
            wide
              ? "mt-5 min-h-36 md:col-start-2 md:row-span-3 md:row-start-1 md:mt-0"
              : "mt-5 min-h-36"
          }
        >
          <span role="status" className="sr-only">
            {selected < powers.length ? `${selected + 1}${t("star")} ` : ""}
            {node.name} {t("selected")}
          </span>
          <p className="text-sm text-ornament">
            {selected < powers.length
              ? selected + 1 + t("powerSuffix")
              : node.category === "Rune"
                ? t("runeStar")
                : node.category === "Gifts"
                  ? t("gift")
                  : node.category === "Bonus"
                    ? t("bonusStar")
                    : t("celestial")}
          </p>
          <h3
            ref={heading}
            tabIndex={-1}
            aria-describedby="selected-star-effect"
            className="mt-1 text-xl font-bold text-balance text-[#ffe2aa] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <GuideText text={node.name} inConstellation />
          </h3>
          {/* 같은 칸에 겹쳐 현재 화면에서 가장 긴 설명만큼 공간을 확보한다. */}
          <div className="mt-3 grid grid-cols-1 whitespace-pre-line [overflow-wrap:anywhere]">
            {nodes.map(({ effect }, i) => (
              <p
                key={i}
                ref={i === selected ? description : undefined}
                id={i === selected ? "selected-star-effect" : undefined}
                aria-hidden={i !== selected}
                className={
                  i === selected
                    ? "col-start-1 row-start-1 scroll-mb-6"
                    : "invisible col-start-1 row-start-1"
                }
              >
                {selected === i ? (
                  <GuideText text={effect} inConstellation preferKeywords />
                ) : (
                  <EffectText text={effect} />
                )}
              </p>
            ))}
          </div>
          <UnlockCost cost={node.cost} region={region} slug={slug} />
          <a
            href={sky.source}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-block py-2 text-sm text-muted underline underline-offset-4 transition-colors duration-150 ease-out hover:text-title"
          >
            {t("costTable")} <ArrowUpRight aria-hidden="true" size="1em" className="inline-block shrink-0 align-middle" />
            <span className="sr-only"> {t("newTab")}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
