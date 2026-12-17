import type { CatalogChampion, CatalogFilters, Champion } from "../catalog";
import { ChampionCard } from "./champion-card";

type Props = {
  results: CatalogChampion[];
  filters: CatalogFilters;
  onSelect: (champion: Champion) => void;
  onReset: () => void;
};

export function ChampionGrid({ results, filters, onSelect, onReset }: Props) {
  const parts: string[] = [];
  if (filters.region) parts.push(`‘${filters.region}’ 지역`);
  const trimmedQuery = filters.query.trim();
  if (trimmedQuery) parts.push(`‘${trimmedQuery}’`);

  const emptyMessage = parts.length
    ? `${parts.join(" / ")}에 해당하는 챔피언이 없습니다.`
    : "검색 결과가 없습니다.";

  return (
    <section aria-label="공략 목록">
      <div className="grid grid-cols-2 gap-3 min-[520px]:grid-cols-3 min-[720px]:grid-cols-4 min-[940px]:grid-cols-5 min-[1120px]:grid-cols-6 desktop:gap-4">
        {results.map((champion, index) => (
          <ChampionCard
            key={champion.id}
            eager={index < 12}
            champion={champion}
            onSelect={onSelect}
          />
        ))}
        {!results.length && (
          <div className="col-span-full py-6 text-center text-base">
            <p className="break-keep">{emptyMessage}</p>
            <p className="mt-1.5 text-sm text-[#cfc7b8]">
              검색어를 바꾸거나 필터를 초기화해 보세요.
            </p>
            <button
              type="button"
              className="game-button mx-auto mt-4 block px-4 py-3"
              onClick={onReset}
            >
              전체 목록 보기
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
