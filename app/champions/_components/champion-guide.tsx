import { ArrowUpRight } from "lucide-react";
import koPowers from "@/content/glossary/powers.generated.json";
import enPowers from "@/content/glossary/en/powers.json";
import { ui } from "@/app/translations";
import { localizedDate, pageMetadata, siteOrigin } from "@/app/site";
import { StructuredData } from "@/app/_components/structured-data";
import { Contents } from "./navigation";
import { CardPreview } from "./card-preview";
import { Constellation } from "./constellation";
import { RelicBuilds } from "./relic-builds";

import { GuideText, GuideProvider } from "./guide-text";
import Image from "next/image";
import { SiteHeader } from "../../_components/site-header";
import { SiteFooter } from "../../_components/site-footer";
import type {
  Profile as ChampionProfile,
  Guide,
  PowerPick,
  Sky,
} from "@/content/guides/types";
import { rankedBuilds, type Reference } from "@/content/guides/types";
import { sources } from "@/content/sources";
import { rarityLabels, rarityTextColors } from "@/app/relics/helpers";

const powerRarityLabels = { ...rarityLabels, Legendary: "전설급" } as const;
const powerRarityColors = {
  ...rarityTextColors,
  Legendary: "text-amber-300",
} as const;
const powerRarityRank = {
  Legendary: 0,
  Epic: 1,
  Rare: 2,
  Common: 3,
} as const;

function englishSourceTitle(title: string, url: string) {
  const star = /\((\d+)성( 이전)?\)$/.exec(title);
  if (title.startsWith("RuneterraRelics"))
    return star
      ? `RuneterraRelics (${star[2] ? "before " : ""}${star[1]}★)`
      : "RuneterraRelics";
  if (title.startsWith("LoR 위키")) return "LoR Wiki";
  return new URL(url).hostname.replace(/^www\./, "");
}

function References({ ids, en }: { en: boolean; ids: readonly Reference[] }) {
  const t = ui(en);
  const visible = ids
    .map((id) => (typeof id === "string" ? sources[id] : id))
    .filter(({ url }) => !url.includes("dd.b.pvp.net"));
  if (visible.length === 0) return null;
  return (
    <div className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-sm text-muted">
      {visible.map(({ url, title }) => (
        <a
          key={url}
          className="inline-flex min-h-10 items-center underline decoration-ornament/60 underline-offset-4 hover:text-title"
          href={url}
          target="_blank"
          rel="noopener noreferrer"
        >
          {en && /[가-힣]/.test(title) ? englishSourceTitle(title, url) : title}{" "}
          <ArrowUpRight aria-hidden="true" size="1em" className="inline-block shrink-0 align-middle" />
          <span className="sr-only"> {t("newTab")}</span>
        </a>
      ))}
    </div>
  );
}
export function guideMetadata(profile: ChampionProfile, guide: Guide, en = false) {
  const { name, slug, preview } = profile;
  return pageMetadata(
    `/champions/${slug}`,
    en ? `${name} Guide & Relic Builds` : `${name} 공략`,
    guide.overview.intro,
    en,
    preview[0].id,
  );
}

function Profile({ profile }: { profile: ChampionProfile }) {
  return (
    <div className="flex items-center gap-4 py-5 lg:flex-col lg:pb-8 lg:text-center">
      <div className="relative size-20 shrink-0 overflow-hidden rounded-full border-[3px] border-[#dfb866] bg-[#141219] shadow-[0_0_0_4px_#16131a,0_0_0_5px_#947347] lg:size-28">
        <Image
          src={`/lor/champions/${profile.preview[0].id}.webp`}
          fill
          alt=""
          unoptimized
          style={
            profile.focus
              ? { objectPosition: profile.focus + "% center" }
              : undefined
          }
          className={profile.crop + " object-cover"}
        />
      </div>
      <div className="min-w-0">
        <h1 className="text-3xl font-bold tracking-[-0.015em] text-balance text-[#f3c365]">
          {profile.name}
        </h1>
        <p className="mt-1.5 flex items-center gap-1 text-sm text-[#dfd6ca] lg:justify-center">
          <Image
            src={`/lor/regions/${profile.region}.png`}
            width={22}
            height={22}
            alt=""
            unoptimized
            className="shrink-0"
          />
          {profile.title}
        </p>
      </div>
    </div>
  );
}

function Traits({ profile, en }: { en: boolean; profile: ChampionProfile }) {
  const t = ui(en);
  return (
    <dl className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,7rem),1fr))] gap-5 text-center">
      {[t("style"), t("difficulty")].map((label, i) => (
        <div
          className="relative bg-linear-to-b from-[#22202c] to-[#17172244] pt-7 pb-4 before:absolute before:inset-0 before:border before:border-b-0 before:border-[#dcad60] before:mask-b-from-10% before:mask-b-to-100%"
          key={label}
        >
          <dt className="flex flex-col items-center gap-1 text-sm text-muted">
            <span
              aria-hidden
              className="absolute -top-3 grid h-6 w-16 place-items-center bg-[#1c1a25]"
            >
              {i === 0 ? (
                <svg
                  viewBox="0 0 32 32"
                  className="size-7 fill-current stroke-none text-[#d760f2]"
                >
                  <path d="M6 8A14 14 0 0 1 30 18a5 5 0 0 1-10 0C20 7 13 4 6 8ZM26 24A14 14 0 0 1 2 14a5 5 0 0 1 10 0c0 11 7 14 14 10Z" />
                </svg>
              ) : (
                <span className="flex -skew-x-12 gap-0.5">
                  {[0, 1, 2, 3].map((n) => (
                    <i
                      key={n}
                      className={`h-4 w-2 ${n >= profile.difficulty ? "bg-[#423b41]" : "bg-linear-to-b from-[#ffbf38] to-[#cb5610]"}`}
                    />
                  ))}
                </span>
              )}
            </span>
            {label}
          </dt>
          <dd
            className={`mt-1 text-xl font-bold ${i ? "text-[#ffb336]" : "text-[#e296ff]"}`}
          >
            {i
              ? [t("easy"), t("normal"), t("hard"), t("expert")][
                  profile.difficulty - 1
                ]
              : profile.style}
          </dd>
        </div>
      ))}
    </dl>
  );
}

function Heading({ children }: { children: string }) {
  return (
    <h2 className="mb-6 flex items-center gap-4 text-2xl font-bold tracking-[-0.015em] text-balance text-heading after:h-px after:flex-1 after:bg-linear-to-r after:from-[#d5ae6a99] after:to-transparent">
      {children}
    </h2>
  );
}

const sharedPowerConfig = [
  { id: "P0074", tip: "duplicatePriority" },
  { id: "P0075", tip: "manaflowPriority" },
] as const;

type ListedPower = PowerPick & { priorityTip?: string };

function PowerList({ powers, en }: { powers: readonly ListedPower[]; en: boolean }) {
  const t = ui(en);
  return (
    <ul className="divide-y divide-[#d3af6e33] border-y border-[#e6be7c33]">
      {[...powers]
        .sort((a, b) => {
          const coreDiff =
            Number(Boolean(b.core)) - Number(Boolean(a.core));
          if (coreDiff !== 0) return coreDiff;
          const rankA = a.rarity ? powerRarityRank[a.rarity] : 4;
          const rankB = b.rarity ? powerRarityRank[b.rarity] : 4;
          return rankA - rankB;
        })
        .map((power) => (
          <li
            key={power.id}
            id={`power-${power.id}`}
            tabIndex={-1}
            className="flex items-start gap-3.5 rounded-sm py-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-title sm:gap-4"
          >
            <Image
              width={64}
              height={64}
              unoptimized
              src={"/lor/powers/" + power.id + ".webp"}
              alt=""
              className="w-12 shrink-0 sm:w-14"
            />
            <div className="min-w-0">
              <h3 className="flex flex-wrap items-center gap-2 font-bold text-[#fff0d6]">
                <span>{power.name}</span>
                {power.rarity && (
                  <span
                    className={`text-sm ${powerRarityColors[power.rarity]}`}
                  >
                    {en
                      ? power.rarity
                      : powerRarityLabels[power.rarity]}
                  </span>
                )}
                {power.core && (
                  <span className="rounded border border-[#fcd57e66] bg-[#fcd57e18] px-1.5 py-0.5 text-xs font-bold tracking-wide text-[#ffdc90]">
                    {t("core")}
                  </span>
                )}
              </h3>
              <p className="mt-1 text-base leading-relaxed whitespace-pre-line text-copy">
                <GuideText text={power.effect} preferKeywords />
              </p>
              {power.note && (
                <p className="mt-1.5 max-w-[70ch] text-sm leading-relaxed text-[#dfd6ca]">
                  <GuideText
                    text={power.note}
                    excludePower={power.name}
                  />
                </p>
              )}
              {power.priorityTip && (
                <p className="mt-1.5 max-w-[70ch] text-sm leading-relaxed text-[#dfd6ca]">
                  <strong className="me-2 text-[#ffdc90]">{t("lowerPriority")}</strong>
                  {power.priorityTip}
                </p>
              )}
            </div>
          </li>
        ))}
    </ul>
  );
}

export function ChampionGuide({
  en = false,
  profile,
  guide,
  sky,
}: {
  en?: boolean;
  profile: ChampionProfile;
  guide: Guide;
  sky: Sky;
}) {
  const t = ui(en);
  const {
    revision,
    references,
    overview,
    tactics,
    growth,
    acquisition,
    powers,
    powersNote,
  } = guide;
  const builds = rankedBuilds(guide.builds);
  const specificPowers = powers?.filter(
    (power) => !sharedPowerConfig.some(({ id }) => id === power.id),
  ) ?? [];
  const sharedPowers = sharedPowerConfig.map(({ id, tip }): ListedPower => {
    const entry = (en ? enPowers : koPowers)[id];
    return {
      id,
      ...entry,
      priorityTip: t(tip),
      rarity: entry.rarity as PowerPick["rarity"],
      note: powers?.find((power) => power.id === id)?.note ?? "",
    };
  });
  const hasPowers = Boolean(powers?.length);
  const cardId = profile.preview[0].id;
  const metadata = guideMetadata(profile, guide, en);
  return (
    <GuideProvider
      cards={profile.cards}
      aliases={profile.aliases}
      powers={sky.powers}
      recommendedPowers={hasPowers ? [...specificPowers, ...sharedPowers] : undefined}
      tooltipPowers={guide.tooltipPowers}
    >
      <StructuredData
        path={`/champions/${profile.slug}`}
        name={profile.name}
        en={en}
        article={{
          headline: metadata.title,
          description: metadata.description,
          dateModified: localizedDate(revision.reviewedAt, en),
          image: siteOrigin + metadata.openGraph.images[0].url,
        }}
      />
      <div className="@container/guide min-h-dvh bg-[#12131d] text-[#ddd9d6] @max-[20rem]/guide:[&>header]:static">
        <a
          href="#main"
          className="sr-only game-button px-4 py-2 text-sm text-title focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-50"
        >
          {t("skip")}
        </a>
        <div
          aria-hidden
          style={{
            backgroundImage: `linear-gradient(120deg,#12131dfc 12%,#181621db 58%,#21121ce8),url(/lor/champions/${cardId}.webp)`,
          }}
          className="pointer-events-none fixed inset-0 bg-cover bg-[position:68%_top]"
        />
        <SiteHeader />
        <main className="catalog-width relative grid grid-cols-1 items-start lg:grid-cols-[190px_minmax(0,1fr)] lg:gap-12 lg:pt-10">
          <aside className="contents lg:sticky lg:top-[calc(var(--header-h)+1.5rem)] lg:block">
            <Profile profile={profile} />
            <div className="sticky top-(--header-h) @max-[20rem]/guide:top-0 z-20 -mx-4 sm:-mx-6 lg:static lg:mx-0">
              <Contents hasPowers={hasPowers} />
            </div>
          </aside>
          <article
            id="main"
            className="min-w-0 space-y-14 pt-7 pb-16 text-base leading-[1.75] font-normal text-pretty break-keep [overflow-wrap:anywhere] lg:pt-3"
          >
            <section
              id="overview"
              className="grid items-center gap-8 md:grid-cols-[minmax(0,1fr)_260px] xl:grid-cols-[minmax(0,1fr)_300px] xl:gap-14"
            >
              <div>
                <Heading>{t("overview")}</Heading>
                <div className="mt-9">
                  <Traits en={en} profile={profile} />
                </div>
                <div className="mt-5 border-t border-ornament bg-linear-to-b from-[#1c1d2aee] to-transparent p-4 sm:p-6">
                  <h3 className="text-lg font-bold text-balance text-[#ffe3ab]">
                    {overview.headline}
                  </h3>
                  <p className="mt-2">
                    <GuideText text={overview.intro} />
                  </p>
                  <p className="mt-3">
                    <GuideText text={overview.win} />
                  </p>
                </div>
              </div>
              <CardPreview preview={profile.preview} note={profile.cardNote} />
            </section>
            <div className="grid gap-x-8 gap-y-7 border-y border-[#e6be7c33] py-6 sm:grid-cols-2">
              {tactics.map(([label, text]) => (
                <div key={label}>
                  <h3 className="mb-2 text-lg font-bold text-heading">
                    {label}
                  </h3>
                  <p>
                    <GuideText text={text} />
                  </p>
                </div>
              ))}
              <div className="sm:col-span-2">
                <References en={en} ids={references.overview} />
              </div>
            </div>
            <section id="constellation">
              <Heading>{t("constellation")}</Heading>
              <Constellation
                sky={sky}
                viewport={profile.viewport}
                slug={profile.slug}
              />
              <h3 className="mt-7 text-lg font-bold text-heading">
                {t("progression")}
              </h3>
              <dl className="mt-4 max-w-[70ch] space-y-6">
                {growth.map(([label, text]) => (
                  <div key={label}>
                    <dt className="font-bold text-[#ffe3ab]">{label}</dt>
                    <dd className="mt-1">
                      <GuideText text={text} />
                    </dd>
                  </div>
                ))}
              </dl>
              <References en={en} ids={references.growth} />
            </section>
            <section id="relics">
              <Heading>{t("relics")}</Heading>
              <RelicBuilds
                key={cardId}
                builds={builds}
                cardId={cardId}
                links={builds.map((build) => (
                  <References en={en} key={build.id} ids={build.sources} />
                ))}
              />
              <h3 className="mt-6 text-lg font-bold text-heading">
                {guide.acquisitionTitle ?? t("acquisition")}
              </h3>
              <p className="max-w-[70ch]">
                <GuideText text={acquisition} />
              </p>
              <References en={en} ids={references.acquisition} />
            </section>
            {hasPowers && (
              <section id="powers">
                <Heading>{t("powers")}</Heading>
                <PowerList powers={specificPowers} en={en} />
                <details className="mt-2">
                  <summary className="cursor-pointer rounded-sm py-3 font-semibold text-[#ffdc90] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-title">
                    {t("sharedPowers")} {sharedPowers.map((power) => power.name).join(" / ")}
                  </summary>
                  <PowerList powers={sharedPowers} en={en} />
                </details>
                {powersNote && (
                  <p className="mt-5 max-w-[70ch] border-s-2 border-[#e07a5f] bg-[#e07a5f14] px-5 py-4 text-sm leading-relaxed text-[#f6ddd6]">
                    <strong className="me-2 font-bold text-[#ffb4a2]">
                      {t("caution")}
                    </strong>
                    <GuideText text={powersNote} />
                  </p>
                )}
                {references.powers && references.powers.length > 0 && (
                  <References en={en} ids={references.powers} />
                )}
              </section>
            )}
            <div className="flex flex-wrap gap-x-5 gap-y-2 border-t border-[#b9995c55] pt-5 text-sm text-muted">
              <span>{t("advice")}</span>
              <span>
                {t("version")}
                {revision.version}
              </span>
              <span>
                {t("patchVersion")} {revision.patch}
              </span>
              <span>
                {t("reviewed")} {revision.reviewedAt}
              </span>
            </div>
          </article>
        </main>
        <div className="relative">
          <SiteFooter />
        </div>
      </div>
    </GuideProvider>
  );
}
