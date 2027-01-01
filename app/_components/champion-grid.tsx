import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { regionName } from "@/app/ui";
import { useUi } from "@/app/_components/locale";
import { EmptyResults } from "./catalog-controls";
import {
  bonusLabels,
  matchingBonuses,
  type CatalogChampion,
  type CatalogFilters,
  type Champion,
} from "../catalog";
import { ChampionCard } from "./champion-card";

type Props = {
  results: CatalogChampion[];
  filters: CatalogFilters;
  onSelect: (champion: Champion) => void;
  onReset: () => void;
};

export function ChampionGrid({ results, filters, onSelect, onReset }: Props) {
  const { en, t } = useUi();
  const parts: string[] = [];
  if (filters.bonus) parts.push(bonusLabels[filters.bonus][en ? 1 : 0]);
  if (filters.region)
    parts.push(en ? regionName(filters.region) : `‘${filters.region}’ 지역`);
  const trimmedQuery = filters.query.trim();
  if (trimmedQuery) parts.push(`‘${trimmedQuery}’`);

  const emptyMessage = parts.length
    ? en
      ? `No champions match ${parts.join(" / ")}.`
      : `${parts.join(" / ")}에 해당하는 챔피언이 없습니다.`
    : t("noResults");

  const singleEffect =
    filters.bonus && !["all", "global", "gift"].includes(filters.bonus)
      ? filters.bonus
      : null;

  return (
    <section aria-label={t("guideList")}>
      <div
        className={`grid ${filters.bonus && filters.bonus !== "all" ? "auto-rows-fr" : ""} grid-cols-2 gap-3 min-[520px]:grid-cols-3 min-[720px]:grid-cols-4 min-[940px]:grid-cols-5 min-[1120px]:grid-cols-6 desktop:gap-4`}
      >
        {results.map((champion, index) => {
          const card = (
            <ChampionCard
              key={champion.id}
              eager={index < 18}
              champion={champion}
              onSelect={onSelect}
            />
          );
          if (!filters.bonus || !champion.slug) return card;
          const bonuses = matchingBonuses(champion, filters);
          const sharedHeading =
            singleEffect && bonuses.length > 1 ? singleEffect : null;
          const guide = `${en ? "/en" : ""}/champions/${champion.slug}`;
          return (
            <article
              key={champion.id}
              aria-label={champion.name}
              className="flex min-w-0 flex-col bg-[#0b1420ee]"
            >
              {card}
              <div className="flex flex-1 flex-col border border-t-0 border-[#b9995c66] text-[0.8125rem] leading-normal text-parchment">
                {sharedHeading && (
                  <p className="px-2 pt-2 font-semibold text-ornament">
                    {bonusLabels[sharedHeading][en ? 1 : 0]}
                  </p>
                )}
                <ul className="flex flex-1 flex-col divide-y divide-[#b9995c44]">
                  {bonuses.map(
                    ({ node, effect, value, regions, card: gift }) => (
                      <li key={node + effect} className="flex flex-1">
                        <Link
                          id={`bonus-${champion.slug}-${effect}-${encodeURIComponent(node)}`}
                          href={guide + "#bonus-" + encodeURIComponent(node)}
                          prefetch={false}
                          scroll={false}
                          className="group flex min-h-11 w-full flex-col justify-center gap-0.5 px-2 py-1.5 hover:bg-[#253955] focus-visible:bg-[#253955] focus-visible:outline-offset-[-3px] active:bg-[#31476a] motion-safe:transition-colors"
                        >
                          <span className="sr-only">
                            {champion.name} / {t("viewStars")} /
                          </span>
                          <strong
                            className={
                              sharedHeading ? "sr-only" : "block text-ornament"
                            }
                          >
                            {gift
                              ? gift[en ? 1 : 0]
                              : bonusLabels[effect][en ? 1 : 0]}
                          </strong>
                          <div className="flex flex-wrap items-center gap-x-1.5">
                            <span className="min-w-min flex-1 break-keep">
                              {gift
                                ? en
                                  ? "Other Spirit Blossom champions create this at Game Start"
                                  : "다른 영혼의 꽃 챔피언 / 게임 시작 시 생성"
                                : regions.length
                                  ? regions
                                      .map((name) =>
                                        en ? regionName(name) : name,
                                      )
                                      .join(" / ")
                                  : en
                                    ? "All champions"
                                    : "모든 챔피언"}
                            </span>
                            <strong className="ms-auto inline-flex shrink-0 items-center text-base font-bold tabular-nums text-accent">
                              {gift ? "" : "+"}
                              {value}
                              {["xp", "epicItem", "epicPower", "gift"].includes(
                                effect,
                              )
                                ? "%"
                                : ""}
                              <ChevronRight
                                aria-hidden="true"
                                className="size-4 text-ornament group-hover:text-title"
                              />
                            </strong>
                          </div>
                        </Link>
                      </li>
                    ),
                  )}
                </ul>
              </div>
            </article>
          );
        })}
        {!results.length && (
          <EmptyResults
            message={emptyMessage}
            action={t("showAll")}
            onReset={onReset}
          />
        )}
      </div>
    </section>
  );
}
