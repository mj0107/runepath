import { regionName } from "@/app/ui";
import { useUi } from "@/app/_components/locale";
import { EmptyResults } from "./catalog-controls";
import type { CatalogChampion, CatalogFilters, Champion } from "../catalog";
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
  if (filters.region)
    parts.push(en ? regionName(filters.region) : `‘${filters.region}’ 지역`);
  const trimmedQuery = filters.query.trim();
  if (trimmedQuery) parts.push(`‘${trimmedQuery}’`);

  const emptyMessage = parts.length
    ? en
      ? `No champions match ${parts.join(" / ")}.`
      : `${parts.join(" / ")}에 해당하는 챔피언이 없습니다.`
    : t("noResults");

  return (
    <section aria-label={t("guideList")}>
      <div className="grid grid-cols-2 gap-3 min-[520px]:grid-cols-3 min-[720px]:grid-cols-4 min-[940px]:grid-cols-5 min-[1120px]:grid-cols-6 desktop:gap-4">
        {results.map((champion, index) => (
          <ChampionCard
            key={champion.id}
            eager={index < 18}
            champion={champion}
            onSelect={onSelect}
          />
        ))}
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
