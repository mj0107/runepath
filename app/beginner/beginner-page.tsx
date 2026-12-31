import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, ChevronDown, X } from "lucide-react";
import { GuideText } from "@/app/_components/guide-text";
import { Term } from "@/app/_components/guide-text/term";
import { SiteFooter } from "@/app/_components/site-footer";
import { SiteHeader } from "@/app/_components/site-header";
import { currentPatch, roster } from "@/app/catalog";
import { getChampionCampaignHref } from "@/content/adventures";
import { championNames } from "@/app/en/i18n";
import { publishedGuides } from "@/app/published-guides";
import { ui } from "@/app/translations";
import { localPath } from "@/app/ui";
import {
  beginnerMeta,
  beginnerReviewedAt,
  campaignRelics,
  commonMistakes,
  constellationCosts,
  currencies,
  epicRelicIds,
  levelingTips,
  levelMilestones,
  practicalTips,
  quickSummary,
  rareRelicIds,
  regionGuideIntro,
  roadmapSteps,
  shopGuides,
  spiritBlossomConstellationNote,
} from "@/content/beginner-guide";
import { BeginnerNav } from "./beginner-nav";
import { GlossarySection } from "./glossary-section";
import { RegionPicks } from "./region-picks";
import { RelicChip } from "./relic-chip";

const championBySlug = new Map(
  roster.flatMap((c) => {
    const slug = publishedGuides[c.id];
    return slug ? [[slug, c] as const] : [];
  }),
);

const mustCampaignRelics = campaignRelics.filter((r) => r.priority === "must");
const extraCampaignRelics = campaignRelics.filter((r) => r.priority !== "must");

function SectionHeading({ children }: { children: string }) {
  return (
    <h2 className="mb-5 flex items-center gap-4 text-2xl leading-[1.25] font-bold tracking-[-0.015em] text-heading after:h-px after:flex-1 after:bg-linear-to-r after:from-[#d5ae6a99] after:to-transparent">
      {children}
    </h2>
  );
}

const tierBadgeStyle: Record<"must" | "good" | "situational" | "skip", string> = {
  must: "border-highlight/70 bg-[#523914] text-title",
  good: "border-status-ok-border/60 bg-status-ok-bg text-status-ok-text",
  situational: "border-status-info-border/60 bg-status-info-bg text-status-info-text",
  skip: "border-status-danger-border/60 bg-status-danger-bg text-status-danger-text",
};

function CampaignRelicRows({
  rows,
  en,
}: {
  rows: readonly (typeof campaignRelics)[number][];
  en: boolean;
}) {
  const lang = en ? "en" : "ko";
  return (
    <tbody className="divide-y divide-ornament/15">
      {rows.map((row) => {
        const champ = championBySlug.get(row.slug);
        const champName = champ
          ? en
            ? championNames[champ.id]
            : champ.name
          : row.slug;
        return (
          <tr key={row.slug}>
            <td className="px-4 py-3 whitespace-nowrap">
              <span
                className={`inline-block rounded-[2px] border px-2 py-0.5 text-xs font-semibold ${tierBadgeStyle[row.priority]}`}
              >
                {row.priority === "must"
                  ? en
                    ? "First"
                    : "최우선"
                  : en
                    ? "Later"
                    : "추가"}
              </span>
            </td>
            <td className="px-4 py-3 whitespace-nowrap">
              <Link
                href={
                  getChampionCampaignHref(row.slug, en) ??
                  localPath(`/champions/${row.slug}`, en)
                }
                className="font-semibold text-parchment underline decoration-ornament/50 underline-offset-4 hover:text-title"
              >
                {champName}
              </Link>
            </td>
            <td className="px-4 py-3">
              {row.relicId ? (
                <RelicChip id={row.relicId} />
              ) : (
                <Term
                  entry={{
                    kind: "keyword",
                    name: row.fallbackName[lang],
                    description: row.fallbackEffect[lang],
                  }}
                  label={row.fallbackName[lang]}
                  triggerClassName="inline-flex min-h-10 cursor-help items-center rounded-[2px] border border-[#6fa8dc66] bg-[#121a28e6] px-2.5 py-1.5 text-sm font-medium text-parchment underline decoration-dotted decoration-[#9bc8f088] underline-offset-4 transition-colors duration-150 ease-out hover:border-[#9bc8f0] hover:bg-[#1c2940] hover:text-title focus-visible:outline-2"
                />
              )}
            </td>
            <td className="px-4 py-3 text-copy">{row.note[lang]}</td>
          </tr>
        );
      })}
    </tbody>
  );
}

export default function BeginnerPage({ en = false }: { en?: boolean }) {
  const t = ui(en);
  const lang = en ? "en" : "ko";

  return (
    <div className="catalog-shell">
      <a
        href="#main"
        className="sr-only game-button px-4 py-2 text-sm text-title focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-50"
      >
        {t("skip")}
      </a>
      <SiteHeader active="beginner" />
      <div className="catalog-scroll">
        <div className="catalog-width grid flex-1 grid-cols-1 items-start lg:grid-cols-[190px_minmax(0,1fr)] lg:gap-10 lg:pt-8">
          <aside className="contents lg:sticky lg:top-[calc(var(--header-h)+1.5rem)] lg:block">
            <div className="sticky top-(--header-h) z-20 -mx-4 sm:-mx-6 lg:static lg:mx-0">
              <BeginnerNav />
            </div>
          </aside>

          <main
            id="main"
            className="min-w-0 space-y-16 py-8 pb-16 text-base leading-[1.65] break-keep lg:py-2 lg:pb-16"
          >
            {/* Hero */}
            <header className="space-y-6">
              <div className="space-y-2.5">
                <p className="text-sm font-semibold tracking-wide text-ornament tabular-nums">
                  {en
                    ? `Updated for Patch ${currentPatch}`
                    : `패치 ${currentPatch} 기준 입문 가이드`}
                </p>
                <h1 className="text-3xl leading-[1.2] font-bold tracking-[-0.02em] text-title sm:text-4xl">
                  {beginnerMeta.heading[lang]}
                </h1>
                <p className="text-base leading-[1.65] text-copy">
                  {beginnerMeta.lead[lang]}
                </p>
              </div>

              {/* 3-card core summary */}
              <dl className="grid gap-3 md:grid-cols-3">
                {quickSummary.map((item) => (
                  <div
                    key={item.label.en}
                    className="grid content-start gap-y-1.5 rounded-[2px] border border-ornament/45 bg-[#121c2ce6] p-4 md:row-span-3 md:grid-rows-subgrid"
                  >
                    <dt className="text-sm font-semibold text-ornament">
                      {item.label[lang]}
                    </dt>
                    <dd className="text-lg leading-[1.3] font-bold text-title tabular-nums">
                      {item.value[lang]}
                    </dd>
                    <dd className="text-sm leading-[1.55] text-copy">
                      <GuideText text={item.detail[lang]} />
                    </dd>
                  </div>
                ))}
              </dl>

              {/* Lightweight quick settings strip */}
              <div className="rounded-[2px] bg-[#101925cc] px-4 py-3.5 sm:px-5">
                <h2 className="text-base font-bold text-heading">
                  {beginnerMeta.quickTipsTitle[lang]}
                </h2>
                <ul className="mt-2 flex flex-wrap items-baseline gap-x-6 gap-y-2 text-[0.9375rem] leading-[1.55] text-copy lg:justify-between">
                  {beginnerMeta.quickTips.map((tip) => (
                    <li key={tip.label.en}>
                      <strong className="me-1.5 font-semibold text-parchment">
                        {tip.label[lang]}
                      </strong>
                      <span className="text-muted">{tip.text[lang]}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </header>

            {/* 1. Roadmap */}
            <section id="roadmap">
              <SectionHeading>
                {en ? "Getting started roadmap" : "초반 진행 순서"}
              </SectionHeading>
              <ol className="space-y-4">
                {roadmapSteps.map((item) => (
                  <li
                    key={item.step}
                    className="rounded-[2px] border border-ornament/35 bg-[#111926e6] p-5 sm:p-6"
                  >
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="inline-flex size-7 shrink-0 items-center justify-center rounded-full border border-highlight bg-[#3b2d17] text-sm font-bold text-title tabular-nums">
                        {item.step}
                      </span>
                      <h3 className="text-lg leading-[1.3] font-bold text-parchment">
                        {item.title[lang]}
                      </h3>
                      <span className="rounded-[2px] border border-ornament/40 bg-[#1a273b] px-2 py-0.5 text-xs font-semibold text-accent">
                        {item.badge[lang]}
                      </span>
                    </div>
                    <p className="mt-3 text-base leading-[1.65] font-medium text-title">
                      <GuideText text={item.goal[lang]} />
                    </p>
                    <ul className="mt-2.5 list-disc space-y-1.5 ps-5 text-base leading-[1.65] text-copy">
                      {item.points.map((pt) => (
                        <li key={pt.en}>
                          <GuideText text={pt[lang]} />
                        </li>
                      ))}
                    </ul>
                    {"link" in item && item.link && (
                      <div className="mt-4">
                        <Link
                          href={
                            item.link.href.startsWith("#")
                              ? item.link.href
                              : localPath(item.link.href, en)
                          }
                          className="game-button inline-flex min-h-10 items-center gap-2 px-4 text-sm text-accent"
                        >
                          {item.link.label[lang]}
                          <ArrowRight aria-hidden="true" size={15} />
                        </Link>
                      </div>
                    )}
                  </li>
                ))}
              </ol>
            </section>

            {/* 2. Progression & Currencies */}
            <section id="systems" className="space-y-10">
              <div>
                <SectionHeading>
                  {en ? "Constellation & star costs" : "별자리 성급 비용"}
                </SectionHeading>
                <p className="mb-4 text-base leading-[1.65] text-muted">
                  {en
                    ? "Standard 0★–6★ main nodes. Side bonus and Gemstone nodes can wait until late-game."
                    : "표준 별자리 메인 노드 기준입니다. 옆길 보조 노드와 보석 노드는 나중에 찍어도 됩니다."}
                </p>
                <div
                  tabIndex={0}
                  role="region"
                  aria-label={en ? "Constellation costs" : "별자리 성급 비용표"}
                  className="overflow-x-auto rounded-[2px] border border-ornament/35 bg-[#101824e6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-title"
                >
                  <table className="w-full min-w-[540px] border-collapse text-start text-[0.9375rem]">
                    <thead>
                      <tr className="border-b border-ornament/30 bg-[#182334] text-heading">
                        <th scope="col" className="px-4 py-3 font-semibold">
                          {en ? "Stage" : "단계"}
                        </th>
                        <th scope="col" className="px-4 py-3 font-semibold">
                          {en ? "Fragments" : "파편"}
                        </th>
                        <th scope="col" className="px-4 py-3 font-semibold">
                          {en ? "Regional material" : "추가 지역 재화"}
                        </th>
                        <th scope="col" className="px-4 py-3 font-semibold">
                          {en ? "Key unlock" : "핵심 변화"}
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-ornament/15">
                      {constellationCosts.map((row) => {
                        const isKey = "highlight" in row && row.highlight;
                        return (
                          <tr
                            key={row.stage.en}
                            className={isKey ? "bg-[#2b2213b3]" : undefined}
                          >
                            <td className="px-4 py-3 font-semibold whitespace-nowrap text-parchment tabular-nums">
                              <span>{row.stage[lang]}</span>
                              {isKey && (
                                <span className="ms-2 inline-block rounded-[2px] border border-highlight/60 bg-[#523914] px-1.5 py-0.5 text-xs font-semibold text-title">
                                  {en ? "Key" : "핵심"}
                                </span>
                              )}
                            </td>
                            <td className="px-4 py-3 font-semibold whitespace-nowrap text-accent tabular-nums">
                              {row.fragments}
                            </td>
                            <td className="px-4 py-3 whitespace-nowrap text-copy tabular-nums">
                              {row.extra[lang]}
                            </td>
                            <td className="px-4 py-3 text-copy">
                              {row.effect[lang]}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
                <p className="mt-3 text-sm leading-[1.6] text-muted">
                  {spiritBlossomConstellationNote[lang]}
                </p>
              </div>

              <div>
                <h3 className="mb-3 text-xl leading-[1.3] font-bold text-heading">
                  {en ? "Champion level milestones" : "챔피언 레벨 핵심 구간"}
                </h3>
                <div className="grid gap-3 md:grid-cols-3">
                  {levelMilestones.map((m) => {
                    const isKey = "highlight" in m && m.highlight;
                    return (
                      <div
                        key={m.level}
                        className={`grid gap-y-1.5 rounded-[2px] border p-4 md:row-span-2 md:grid-rows-subgrid ${
                          isKey
                            ? "border-highlight/60 bg-[#2a2112e6]"
                            : "border-ornament/25 bg-[#111926d9]"
                        }`}
                      >
                        <div className="flex min-h-6 flex-wrap items-center gap-2">
                          <span className="text-base font-bold text-accent tabular-nums">
                            {m.level}
                          </span>
                          {isKey && (
                            <span className="rounded-[2px] border border-highlight/60 bg-[#523914] px-1.5 py-0.5 text-xs font-semibold text-title">
                              {en ? "Key" : "핵심"}
                            </span>
                          )}
                        </div>
                        <p className="text-[0.9375rem] leading-[1.55] text-copy">
                          {m.desc[lang]}
                        </p>
                      </div>
                    );
                  })}
                </div>
                <div className="mt-5 rounded-[2px] bg-[#111926cc] px-4 py-4 sm:px-5">
                  <h4 className="text-base font-bold text-parchment">
                    {levelingTips.title[lang]}
                  </h4>
                  <ul className="mt-2 list-disc space-y-1.5 ps-5 text-base leading-[1.65] text-copy">
                    {levelingTips.items.map((item) => (
                      <li key={item.en}>{item[lang]}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div>
                <h3 className="mb-3 text-xl leading-[1.3] font-bold text-heading">
                  {en ? "Currencies at a glance" : "핵심 재화 6종"}
                </h3>
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {currencies.map((c) => (
                    <article
                      key={c.name.en}
                      className="grid gap-y-2.5 rounded-[2px] border border-ornament/30 bg-[#111926e6] p-4 sm:row-span-3 sm:grid-rows-subgrid"
                    >
                      <div className="flex min-h-8 items-center gap-2.5">
                        <Image
                          src={c.icon}
                          alt=""
                          width={32}
                          height={32}
                          unoptimized
                          className="size-8 shrink-0 object-contain"
                        />
                        <h4 className="min-w-0 text-base leading-snug font-bold text-title">
                          {c.name[lang]}
                        </h4>
                      </div>
                      <p className="text-[0.9375rem] leading-[1.55] text-copy">
                        {c.use[lang]}
                      </p>
                      <p className="text-sm leading-[1.5] text-muted">
                        {c.source[lang]}
                      </p>
                    </article>
                  ))}
                </div>
              </div>
            </section>

            {/* 3. Champions by Region */}
            <section id="regions">
              <SectionHeading>
                {en ? "Best starter champions by region" : "지역별 추천 챔피언"}
              </SectionHeading>
              <p className="mb-4 text-base leading-[1.65] text-copy">
                {regionGuideIntro.lead[lang]}
              </p>
              <div className="mb-6 rounded-[2px] border border-status-info-border/45 bg-status-info-bg/80 p-4">
                <h3 className="text-base font-bold text-status-info-text">
                  {regionGuideIntro.dualRegionTitle[lang]}
                </h3>
                <p className="mt-1 text-[0.9375rem] leading-[1.6] text-parchment">
                  {regionGuideIntro.dualRegionText[lang]}
                </p>
              </div>
              <RegionPicks />
            </section>

            {/* 4. Shop Priorities */}
            <section id="shops" className="space-y-10">
              <div>
                <SectionHeading>
                  {en ? "Shop spending guide" : "상점 구매 가이드"}
                </SectionHeading>

                <div className="space-y-4">
                  <div>
                    <h3 className="text-xl leading-[1.3] font-bold text-parchment">
                      {shopGuides.emporium.title[lang]}
                    </h3>
                    <p className="mt-1.5 text-base leading-[1.65] text-muted">
                      {shopGuides.emporium.summary[lang]}
                    </p>
                  </div>
                  <div
                    tabIndex={0}
                    role="region"
                    aria-label={shopGuides.emporium.title[lang]}
                    className="overflow-x-auto rounded-[2px] border border-ornament/35 bg-[#101824e6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-title"
                  >
                    <table className="w-full min-w-[540px] border-collapse text-start text-[0.9375rem]">
                      <thead>
                        <tr className="border-b border-ornament/30 bg-[#182334] text-heading">
                          <th scope="col" className="px-4 py-3 font-semibold">
                            {en ? "Priority" : "우선순위"}
                          </th>
                          <th scope="col" className="px-4 py-3 font-semibold">
                            {en ? "Item" : "상품"}
                          </th>
                          <th scope="col" className="px-4 py-3 font-semibold">
                            {en ? "Cost" : "가격"}
                          </th>
                          <th scope="col" className="px-4 py-3 font-semibold">
                            {en ? "Notes" : "핵심"}
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-ornament/15">
                        {shopGuides.emporium.rows.map((row) => (
                          <tr key={row.item.en}>
                            <td className="px-4 py-3 whitespace-nowrap">
                              <span
                                className={`inline-block rounded-[2px] border px-2 py-0.5 text-xs font-semibold ${tierBadgeStyle[row.tier]}`}
                              >
                                {row.tierLabel[lang]}
                              </span>
                            </td>
                            <td className="px-4 py-3 font-semibold whitespace-nowrap text-parchment">
                              {row.item[lang]}
                            </td>
                            <td className="px-4 py-3 whitespace-nowrap text-accent tabular-nums">
                              {row.cost[lang]}
                            </td>
                            <td className="px-4 py-3 text-copy">
                              {row.tier === "situational" ? (
                                <GuideText text={row.desc[lang]} />
                              ) : (
                                row.desc[lang]
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

              <div className="space-y-5">
                <div>
                  <h3 className="text-xl leading-[1.3] font-bold text-parchment">
                    {shopGuides.glory.title[lang]}
                  </h3>
                  <p className="mt-1.5 text-base leading-[1.65] text-muted">
                    {shopGuides.glory.summary[lang]}
                  </p>
                </div>

                <div className="rounded-[2px] border border-highlight/60 bg-[#2b2010e6] p-4 sm:p-5">
                  <h4 className="text-base font-bold text-title">
                    {shopGuides.glory.ruleTitle[lang]}
                  </h4>
                  <p className="mt-1.5 text-base leading-[1.65] text-parchment">
                    {shopGuides.glory.ruleBody[lang]}
                  </p>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  {shopGuides.glory.relicPriority.map((group) => (
                    <div
                      key={group.label.en}
                      className="grid gap-y-3 rounded-[2px] border border-ornament/35 bg-[#111926e6] p-4 md:row-span-3 md:grid-rows-subgrid"
                    >
                      <span
                        className={`inline-block self-start justify-self-start rounded-[2px] border px-2 py-0.5 text-xs font-semibold ${tierBadgeStyle[group.tone]}`}
                      >
                        {group.label[lang]}
                      </span>
                      <div className="flex flex-wrap content-start items-start gap-2">
                        {group.relicIds.map((id) => (
                          <RelicChip key={id} id={id} size="md" />
                        ))}
                      </div>
                      <p className="text-[0.9375rem] leading-[1.55] text-muted">
                        {group.note[lang]}
                      </p>
                    </div>
                  ))}
                </div>

                <p className="border-s-2 border-status-danger-border bg-status-danger-bg/60 px-4 py-3 text-[0.9375rem] leading-[1.6] text-status-danger-text">
                  <GuideText text={shopGuides.glory.cautionScissors[lang]} />
                </p>

                <div
                  tabIndex={0}
                  role="region"
                  aria-label={shopGuides.glory.title[lang]}
                  className="overflow-x-auto rounded-[2px] border border-ornament/35 bg-[#101824e6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-title"
                >
                  <table className="w-full min-w-[540px] border-collapse text-start text-[0.9375rem]">
                    <thead>
                      <tr className="border-b border-ornament/30 bg-[#182334] text-heading">
                        <th scope="col" className="px-4 py-3 font-semibold">
                          {en ? "Priority" : "우선순위"}
                        </th>
                        <th scope="col" className="px-4 py-3 font-semibold">
                          {en ? "Item" : "상품"}
                        </th>
                        <th scope="col" className="px-4 py-3 font-semibold">
                          {en ? "Cost / Cap" : "가격 / 월 한도"}
                        </th>
                        <th scope="col" className="px-4 py-3 font-semibold">
                          {en ? "Notes" : "핵심"}
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-ornament/15">
                      {shopGuides.glory.stockRows.map((row) => (
                        <tr key={row.item.en}>
                          <td className="px-4 py-3 whitespace-nowrap">
                            <span
                              className={`inline-block rounded-[2px] border px-2 py-0.5 text-xs font-semibold ${tierBadgeStyle[row.tier]}`}
                            >
                              {row.tierLabel[lang]}
                            </span>
                          </td>
                          <td className="px-4 py-3 font-semibold whitespace-nowrap text-parchment">
                            {row.item[lang]}
                          </td>
                          <td className="px-4 py-3 whitespace-nowrap text-accent tabular-nums">
                            {row.cost[lang]}
                          </td>
                          <td className="px-4 py-3 text-copy">
                            {row.desc[lang]}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <p className="border-s-2 border-ornament bg-[#182436cc] px-4 py-3 text-[0.9375rem] leading-[1.6] text-copy">
                  {shopGuides.glory.resetNote[lang]}
                </p>

                <details className="group rounded-[2px] border border-ornament/30 bg-[#101824cc]">
                  <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 text-base font-bold text-heading hover:text-title focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-title sm:px-5 [&::-webkit-details-marker]:hidden">
                    <span>{shopGuides.spending.title[lang]}</span>
                    <ChevronDown
                      aria-hidden="true"
                      size={18}
                      className="shrink-0 transition-transform duration-150 ease-out group-open:rotate-180"
                    />
                  </summary>
                  <p className="border-t border-ornament/20 px-4 py-4 text-base leading-[1.65] text-copy sm:px-5">
                    {shopGuides.spending.body[lang]}
                  </p>
                </details>
              </div>
            </section>

            {/* 5. Must-Have Relics */}
            <section id="relics" className="space-y-8">
              <div>
                <SectionHeading>
                  {en ? "Must-have relics" : "핵심 유물 정리"}
                </SectionHeading>
                <p className="mb-4 text-base leading-[1.65] text-muted">
                  {en
                    ? "Beat these 2★ campaigns for guaranteed Rare relics. Click a champion to open its campaign map, or click any relic to check its effect."
                    : "초반 챔피언 2성 캠페인을 깨면 아래 희귀 유물을 확정으로 받습니다. 챔피언 이름을 누르면 해당 캠페인 지도로 이동하고 유물을 누르면 효과를 바로 확인합니다."}
                </p>
                <div
                  tabIndex={0}
                  role="region"
                  aria-label={
                    en
                      ? "Top 8 2-star campaign relics"
                      : "최우선 2성 캠페인 확정 유물 8종"
                  }
                  className="overflow-x-auto rounded-[2px] border border-ornament/35 bg-[#101824e6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-title"
                >
                  <table className="w-full min-w-[540px] border-collapse text-start text-[0.9375rem]">
                    <thead>
                      <tr className="border-b border-ornament/30 bg-[#182334] text-heading">
                        <th scope="col" className="px-4 py-3 font-semibold">
                          {en ? "Priority" : "우선순위"}
                        </th>
                        <th scope="col" className="px-4 py-3 font-semibold">
                          {en ? "2★ Campaign" : "2성 캠페인"}
                        </th>
                        <th scope="col" className="px-4 py-3 font-semibold">
                          {en ? "Guaranteed relic" : "확정 보상 유물"}
                        </th>
                        <th scope="col" className="px-4 py-3 font-semibold">
                          {en ? "Key use" : "주요 활용"}
                        </th>
                      </tr>
                    </thead>
                    <CampaignRelicRows rows={mustCampaignRelics} en={en} />
                  </table>
                </div>

                <details className="group mt-3 rounded-[2px] border border-ornament/30 bg-[#101824cc]">
                  <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 text-[0.9375rem] font-semibold text-parchment hover:text-title focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-title [&::-webkit-details-marker]:hidden">
                    <span>
                      {en
                        ? `Show ${extraCampaignRelics.length} more campaign relics`
                        : `추가 캠페인 유물 ${extraCampaignRelics.length}종 보기`}
                    </span>
                    <ChevronDown
                      aria-hidden="true"
                      size={18}
                      className="shrink-0 transition-transform duration-150 ease-out group-open:rotate-180"
                    />
                  </summary>
                  <div
                    tabIndex={0}
                    role="region"
                    aria-label={
                      en
                        ? "Additional 2-star campaign relics"
                        : "추가 2성 캠페인 확정 유물 4종"
                    }
                    className="overflow-x-auto border-t border-ornament/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-title"
                  >
                    <table className="w-full min-w-[540px] border-collapse text-start text-[0.9375rem]">
                      <thead className="sr-only">
                        <tr>
                          <th scope="col">{en ? "Priority" : "우선순위"}</th>
                          <th scope="col">{en ? "2★ Campaign" : "2성 캠페인"}</th>
                          <th scope="col">{en ? "Guaranteed relic" : "확정 보상 유물"}</th>
                          <th scope="col">{en ? "Key use" : "주요 활용"}</th>
                        </tr>
                      </thead>
                      <CampaignRelicRows rows={extraCampaignRelics} en={en} />
                    </table>
                  </div>
                </details>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="grid gap-y-2.5 rounded-[2px] border border-ornament/35 bg-[#111926e6] p-5 md:row-span-3 md:grid-rows-subgrid">
                  <h3 className="text-lg leading-[1.3] font-bold text-heading">
                    {en ? "Top Rare relics" : "유물함 핵심 희귀 유물"}
                  </h3>
                  <p className="text-[0.9375rem] leading-[1.55] text-muted">
                    {en
                      ? "Grab in Silver Reliquaries or the Emporium (500 Stardust)."
                      : "실버 유물함과 별가루 상점(별가루 500)에서 우선 챙기세요."}
                  </p>
                  <div className="flex flex-wrap content-start items-start gap-2 pt-1">
                    {rareRelicIds.map((id) => (
                      <RelicChip key={id} id={id} size="md" />
                    ))}
                  </div>
                </div>

                <div className="grid gap-y-2.5 rounded-[2px] border border-ornament/35 bg-[#111926e6] p-5 md:row-span-3 md:grid-rows-subgrid">
                  <h3 className="text-lg leading-[1.3] font-bold text-heading">
                    {en ? "Top free & Gold Reliquary Epics" : "무료 및 골드 유물함 서사 1티어"}
                  </h3>
                  <p className="text-[0.9375rem] leading-[1.55] text-muted">
                    {en
                      ? "Full Build is from ASol 4★. Others drop from Gold Reliquaries."
                      : "완전한 채비는 아우렐리온 솔 4성 보상이고 나머지는 골드 유물함에서 나옵니다."}
                  </p>
                  <div className="flex flex-wrap content-start items-start gap-2 pt-1">
                    {epicRelicIds.map((id) => (
                      <RelicChip key={id} id={id} size="md" />
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <Link
                  href={localPath("/relics", en)}
                  className="game-button inline-flex min-h-11 items-center gap-2 px-5 text-sm text-accent"
                >
                  {en
                    ? "Explore full Relic Directory"
                    : "전체 유물 도감에서 사용 챔피언 찾기"}
                  <ArrowRight aria-hidden="true" size={16} />
                </Link>
              </div>
            </section>

            {/* 6. Mistakes first, then Practical Tips */}
            <section id="tips" className="space-y-8">
              <div>
                <SectionHeading>
                  {en ? "Common mistakes & tips" : "흔한 실수와 실전 팁"}
                </SectionHeading>
                <div className="grid gap-3 md:grid-cols-2">
                  {commonMistakes.map((pair) => (
                    <div
                      key={pair.wrong.en}
                      className="grid gap-y-2.5 rounded-[2px] border border-ornament/30 bg-[#111926e6] p-4 text-[0.9375rem] leading-[1.55] md:row-span-2 md:grid-rows-subgrid"
                    >
                      <p className="flex items-start gap-2 text-status-danger-text">
                        <X
                          aria-hidden="true"
                          size={18}
                          className="mt-0.5 shrink-0"
                        />
                        <span>
                          <span className="sr-only">
                            {en ? "Avoid: " : "피할 행동: "}
                          </span>
                          {pair.wrong[lang]}
                        </span>
                      </p>
                      <p className="flex items-start gap-2 text-status-ok-text">
                        <Check
                          aria-hidden="true"
                          size={18}
                          className="mt-0.5 shrink-0"
                        />
                        <span>
                          <span className="sr-only">
                            {en ? "Do instead: " : "권장: "}
                          </span>
                          {pair.right[lang]}
                        </span>
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="mb-3 text-xl leading-[1.3] font-bold text-heading">
                  {en ? "Practical run tips" : "모험 실전 팁"}
                </h3>
                <div className="grid gap-4 sm:grid-cols-2">
                  {practicalTips.map((tip) => (
                    <article
                      key={tip.title.en}
                      className="grid gap-y-2 rounded-[2px] border border-ornament/30 bg-[#111926e6] p-5 sm:row-span-2 sm:grid-rows-subgrid"
                    >
                      <h4 className="text-base font-bold text-parchment">
                        {tip.title[lang]}
                      </h4>
                      <p className="text-base leading-[1.65] text-copy">
                        <GuideText text={tip.body[lang]} />
                      </p>
                    </article>
                  ))}
                </div>
              </div>
            </section>

            {/* 7. Glossary */}
            <section id="glossary">
              <SectionHeading>
                {en ? "Terms & abbreviations" : "커뮤니티 줄임말 사전"}
              </SectionHeading>
              <p className="mb-5 text-base leading-[1.65] text-muted">
                {en
                  ? "Shorthand commonly used in Reddit and community guides. Click highlighted relics or champions for effects and cards."
                  : "디시인사이드나 레딧 공략에서 자주 나오는 줄임말입니다. 밑줄 친 유물이나 챔피언을 누르면 효과와 카드를 바로 볼 수 있습니다."}
              </p>
              <GlossarySection />
            </section>

            <footer className="flex flex-wrap gap-x-5 gap-y-2 border-t border-[#b9995c55] pt-5 text-sm text-muted tabular-nums">
              <span>{t("advice")}</span>
              <span>
                {t("patchVersion")} {currentPatch}
              </span>
              <span>
                {t("reviewed")} {beginnerReviewedAt}
              </span>
            </footer>
          </main>
        </div>
        <SiteFooter />
      </div>
    </div>
  );
}
