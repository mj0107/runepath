import { Contents } from "./navigation";
import { CardPreview } from "./card-preview";
import { Constellation } from "./constellation";
import { RelicBuilds } from "./relic-builds";

import { GuideText, GuideProvider } from "./guide-text";
import Link from "next/link";
import Image from "next/image";
import { Brand } from "../../_components/brand";
import { SiteFooter } from "../../_components/site-footer";
import type {
  Profile as ChampionProfile,
  Guide,
  Sky,
} from "@/content/guides/types";
import type { Reference } from "@/content/guides/types";
import { sources } from "@/content/sources";

function References({ ids }: { ids: readonly Reference[] }) {
  return (
    <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[0.8125rem] text-[#c3bdb8]">
      {ids
        .map((id) => (typeof id === "string" ? sources[id] : id))
        .map(({ url, title }) => (
          <a
            key={url}
            className="underline underline-offset-4"
            href={url}
            target="_blank"
            rel="noreferrer"
          >
            {title} ↗
          </a>
        ))}
    </div>
  );
}
export function guideMetadata(name: string) {
  return {
    title: name + " 공략 | runepath",
    description:
      "챔피언의 길 " +
      name +
      "의 첫 손패와 운영 방법, 별자리 효과, 추천 유물 조합을 확인하세요.",
  };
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

function Traits({ profile }: { profile: ChampionProfile }) {
  return (
    <dl className="grid grid-cols-2 gap-5 text-center">
      {["플레이 스타일", "난이도"].map((label, i) => (
        <div
          className="relative bg-linear-to-b from-[#22202c] to-[#17172244] pt-7 pb-4 before:absolute before:inset-0 before:border before:border-b-0 before:border-[#dcad60] before:mask-b-from-10% before:mask-b-to-100%"
          key={label}
        >
          <dt className="flex flex-col items-center gap-1 text-[0.8125rem] text-[#e1dbd5]">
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
              ? ["쉬움", "보통", "어려움", "매우 어려움"][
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
    <h2 className="mb-6 flex items-center gap-4 text-2xl font-bold tracking-[-0.015em] text-balance text-[#efc578] after:h-px after:flex-1 after:bg-linear-to-r after:from-[#d5ae6a99] after:to-transparent">
      {children}
    </h2>
  );
}

export function ChampionGuide({
  profile,
  guide,
  sky,
}: {
  profile: ChampionProfile;
  guide: Guide;
  sky: Sky;
}) {
  const {
    revision,
    references,
    builds,
    overview,
    tactics,
    growth,
    acquisition,
  } = guide;
  const cardId = profile.preview[0].id;
  return (
    <GuideProvider cards={profile.cards} aliases={profile.aliases}>
      <div className="min-h-dvh bg-[#12131d] text-[#ddd9d6]">
        <a
          href="#main"
          className="sr-only game-button px-4 py-2 text-sm text-[#fff1be] focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-50"
        >
          본문으로 건너뛰기
        </a>
        <div
          aria-hidden
          style={{
            backgroundImage: `linear-gradient(120deg,#12131dfc 12%,#181621db 58%,#21121ce8),url(/lor/champions/${cardId}.webp)`,
          }}
          className="pointer-events-none fixed inset-0 bg-cover bg-[position:68%_top]"
        />
        <header className="relative border-b border-[#b9995c55] bg-[#0b1420e6]">
          <div className="catalog-width flex items-center justify-between py-4">
            <Link
              href="/"
              className="inline-flex text-2xl desktop:text-[1.875rem]"
            >
              <Brand />
            </Link>
            <nav
              aria-label="주요 메뉴"
              className="flex items-center gap-4 text-sm text-[#efc578]"
            >
              <Link href="/" className="inline-flex min-h-11 items-center py-2">
                챔피언 목록
              </Link>
              <Link
                href="/relics"
                className="inline-flex min-h-11 items-center py-2"
              >
                유물 도감
              </Link>
            </nav>
          </div>
        </header>
        <main className="catalog-width relative grid items-start lg:grid-cols-[190px_minmax(0,1fr)] lg:gap-12 lg:pt-10">
          <aside className="contents lg:sticky lg:top-6 lg:block">
            <Profile profile={profile} />
            <div className="sticky top-0 z-20 lg:static">
              <Contents />
            </div>
          </aside>
          <article
            id="main"
            className="min-w-0 space-y-14 pt-7 pb-16 text-base leading-[1.75] font-normal text-pretty break-keep lg:pt-3"
          >
            <section
              id="overview"
              className="grid items-center gap-8 md:grid-cols-[minmax(0,1fr)_260px] xl:grid-cols-[minmax(0,1fr)_300px] xl:gap-14"
            >
              <div>
                <Heading>개요</Heading>
                <div className="mt-9">
                  <Traits profile={profile} />
                </div>
                <div className="mt-5 border-t border-[#d6ad66] bg-linear-to-b from-[#1c1d2aee] to-transparent p-4 sm:p-6">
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
            <div className="grid gap-6 border-y border-[#e6be7c33] py-6 sm:grid-cols-2">
              {tactics.map(([label, text]) => (
                <div key={label}>
                  <h3 className="mb-2 font-bold text-[#efc578]">{label}</h3>
                  <p>
                    <GuideText text={text} />
                  </p>
                </div>
              ))}
              <div className="sm:col-span-2">
                <References ids={references.overview} />
              </div>
            </div>
            <section id="constellation">
              <Heading>별자리</Heading>
              <Constellation
                sky={sky}
                viewport={profile.viewport}
                slug={profile.slug}
              />
              <h3 className="mt-7 font-bold text-[#efc578]">
                투자 목표별 추천
              </h3>
              <dl className="mt-3 max-w-[70ch] space-y-4">
                {growth.map(([label, text]) => (
                  <div key={label}>
                    <dt className="font-bold text-[#ffe3ab]">{label}</dt>
                    <dd>
                      <GuideText text={text} />
                    </dd>
                  </div>
                ))}
              </dl>
              <References ids={references.growth} />
            </section>
            <section id="relics">
              <Heading>유물</Heading>
              <RelicBuilds
                builds={builds}
                cardId={cardId}
                links={builds.map((build) => (
                  <References key={build.id} ids={build.sources} />
                ))}
              />
              <h3 className="mt-6 font-bold text-[#efc578]">
                {guide.acquisitionTitle ?? "유물 획득 방법"}
              </h3>
              <p className="max-w-[70ch]">
                <GuideText text={acquisition} />
              </p>
              <References ids={references.acquisition} />
            </section>
            <div className="flex flex-wrap gap-x-5 gap-y-2 border-t border-[#b9995c55] pt-5 text-sm text-[#c3bdb8]">
              <span>운영과 투자 추천은 runepath 편집 의견입니다.</span>
              <span>runepath 편집본 v{revision.version}</span>
              <span>기준 패치 {revision.patch}</span>
              <span>검토일 {revision.reviewedAt}</span>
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
