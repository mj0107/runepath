import { References } from "@/app/_components/references";
import adventure from "@/content/adventures/zoe.json";
import { regionIcons } from "@/app/catalog";
import { regionName } from "@/app/ui";
import { AdventureIntro } from "./adventure-intro";
import { SiteHeader } from "@/app/_components/site-header";
import { SiteFooter } from "@/app/_components/site-footer";
import type { RelicRarity } from "@/app/relics/helpers";
import { championNames } from "@/app/en/i18n";
import { getChampionBuilds } from "@/app/relics/data";
import { ui } from "@/app/translations";
import { rankedBuilds } from "@/content/guides/types";
import { relics } from "@/content/glossary/relics";
import english from "@/content/glossary/en/relics.json";
import powers from "@/content/glossary/en/powers.json";
import {
  AdventureBuilds,
  type AdventureChampionGroup,
} from "./adventure-builds";

// 공략의 독립성과 조이 전용 여부는 원문을 읽고 지정한다.
const evidenceOrder = { guides: 0, guideVideo: 1, guide: 2, video: 2, sheet: 3 };

export default async function AdventurePage({ en = false }: { en?: boolean }) {
  const guides = await getChampionBuilds(en);
  const names: Record<string, { name: string; rarity: string }> = en
    ? english
    : relics;
  const runes: Record<string, { name: string }> = powers;

  const champions: AdventureChampionGroup[] = guides
    .flatMap((guide): AdventureChampionGroup[] => {
      if (!guide) return [];
      const { champion, slug, builds } = guide;
      const matching = rankedBuilds(builds).filter((build) =>
        build.adventures?.some((item) => item === adventure.slug),
      );
      if (!matching.length) return [];
      return [
        {
          slug,
          championId: champion.id,
          focus: champion.focus,
          name: en ? championNames[champion.id] : champion.name,
          icons: champion.icons,
          regions: Object.keys(regionIcons)
            .filter((region) => champion.icons.includes(regionIcons[region]))
            .map((region) => (en ? regionName(region) : region))
            .join(" / "),
          builds: matching.map(({ id, slots, condition, tip, zoeTip, rune, sources, zoeEvidence }) => ({
            evidence: zoeEvidence ?? ("sheet" as const),
            sample: sources.flatMap((source) =>
              typeof source === "string" || !source.zoeSample ? [] : [source.zoeSample],
            )[0],
            references: <References en={en} ids={sources} />,
            id,
            condition: condition
              .replace(en ? /10★ Zoe(?: adventure)?/ : /10성 조이(?: 모험)?/, "")
              .replace(/\s{2,}/g, " ")
              .replace(/^\s*\/|\/\s*$/g, "")
              .trim(),
            tip: zoeTip ?? tip,
            relics: slots.map((slotId) => ({
              id: slotId,
              name: names[slotId].name,
              rarity: names[slotId].rarity as RelicRarity,
            })),
            rune: rune && {
              id: rune.id,
              required: rune.required,
              name: en ? runes[rune.id].name : rune.name,
            },
          })).sort((a, b) => {
            const order = evidenceOrder[a.evidence] - evidenceOrder[b.evidence];
            if (order || a.evidence !== "sheet") return order;
            return (b.sample?.players ?? 0) - (a.sample?.players ?? 0);
          }),
        },
      ];
    })
    .sort((a, b) => a.name.localeCompare(b.name, en ? "en" : "ko"));

  return (
    <div className="catalog-shell">
      <a
        href="#main"
        className="sr-only game-button px-4 py-2 focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50"
      >
        {ui(en)("skip")}
      </a>
      <SiteHeader active="adventures" />
      <div className="catalog-scroll bg-[#0d1721]">
        <main
          id="main"
          className="mx-auto grid w-full max-w-[1440px] lg:grid-cols-[minmax(340px,36%)_minmax(0,1fr)]"
        >
          <aside
            aria-label={en ? "Adventure summary" : "모험 요약"}
            className="thin-scrollbar overscroll-contain bg-linear-to-b from-[#0d1923] to-[#131d29] [scrollbar-color:#665c4b_#0d1721] lg:border-r lg:border-ornament/35 lg:[@media(min-height:800px)]:sticky lg:[@media(min-height:800px)]:top-(--header-h) lg:[@media(min-height:800px)]:max-h-[calc(100dvh-var(--header-h))] lg:[@media(min-height:800px)]:self-start lg:[@media(min-height:800px)]:overflow-y-auto"
          >
            <AdventureIntro en={en} />
          </aside>
          <div className="min-w-0 px-5 py-6 sm:px-8 lg:px-10 lg:py-8">
            <AdventureBuilds champions={champions} />
          </div>
        </main>
        <SiteFooter />
      </div>
    </div>
  );
}
