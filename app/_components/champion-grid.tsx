import type { Champion } from "../catalog";
import { ChampionCard } from "./champion-card";

type Props = {
  results: Champion[];
  onSelect: (champion: Champion) => void;
  onReset: () => void;
};

export function ChampionGrid({ results, onSelect, onReset }: Props) {
  return (
    <section aria-label="공략 목록">
      <div className="catalog-width grid grid-cols-2 gap-3 py-4 min-[520px]:grid-cols-3 min-[720px]:grid-cols-4 min-[940px]:grid-cols-5 min-[1120px]:grid-cols-6 desktop:gap-4 desktop:py-6">
        {results.map((champion, index) => (
          <ChampionCard
            key={champion.id}
            eager={index < 12}
            champion={champion}
            onSelect={onSelect}
          />
        ))}
        {!results.length && (
          <div
            className="col-span-full py-6 text-center text-base"
            role="status"
          >
            검색 결과가 없습니다.
            <button
              className="game-button mx-auto mt-4 block p-3"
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
