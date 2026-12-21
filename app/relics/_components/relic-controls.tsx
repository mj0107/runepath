import { useUi } from "@/app/_components/locale";
import { useMemo } from "react";
import { CatalogControls } from "@/app/_components/catalog-controls";
import {
  rarityLabels,
  rarityOrder,
  rarityTextColors,
  type RelicEntry,
  type RelicRarity,
  type RelicSort,
} from "../helpers";

export type RelicControlsProps = {
  items: readonly RelicEntry[];
  query: string;
  rarity: RelicRarity | "";
  sort: RelicSort;
  onUpdateFilters: (
    nextQuery: string,
    nextRarity: RelicRarity | "",
    nextSort: RelicSort,
  ) => void;
  onSearchBlur?: () => void;
  onReset: () => void;
};

const sortLabels: Record<RelicSort, string> = {
  popular: "추천순",
  name: "이름순",
};

const chipBase =
  "filter-check inline-flex min-h-9 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-[2px] border border-[#b9995c99] bg-[#131e3099] px-2.5 py-1 text-[0.8125rem] font-semibold tracking-tight text-muted transition-[background-color,border-color,color,box-shadow] duration-150 ease-out hover:border-highlight hover:bg-[#1e2f4db3] hover:text-parchment aria-pressed:border-highlight aria-pressed:bg-linear-to-b aria-pressed:from-[#324c7e] aria-pressed:to-[#182233] aria-pressed:text-accent aria-pressed:shadow-[inset_0_1px_0_#fff1be38,0_0_10px_#e6ac5b38] desktop:text-sm";

export function RelicControls({
  items,
  query,
  rarity,
  sort,
  onUpdateFilters,
  onSearchBlur,
  onReset,
  resultCount,
}: RelicControlsProps & { resultCount: number }) {
  const { en, t } = useUi();
  const rarityCounts = useMemo(() => {
    const counts: Record<RelicRarity, number> = {
      Epic: 0,
      Rare: 0,
      Common: 0,
    };
    for (const item of items) {
      counts[item.rarity] += 1;
    }
    return counts;
  }, [items]);

  const hasFilter = Boolean(query || rarity || sort !== "popular");
  return (
    <>
      <section
        aria-label={t("relicFilters")}
        className="rounded-[3px] border border-[#b9995c66] bg-[#0b1420cc] p-4 shadow-[inset_0_1px_0_#fff1be14,0_8px_20px_#0004] desktop:p-5"
      >
        <CatalogControls
          query={query}
          onQuery={(value) => onUpdateFilters(value, rarity, sort)}
          onSearchBlur={onSearchBlur}
          placeholder={t("relicSearch")}
          label={t("relicSearchLabel")}
          sort={sort}
          sortLabels={en ? { popular: "Most used", name: "Name" } : sortLabels}
          onSort={(value) => onUpdateFilters(query, rarity, value)}
        />
        <div className="mt-4">
          <p
            id="filter-rarity-label"
            className="mb-2 text-[0.8125rem] font-semibold text-ornament desktop:text-sm"
          >
            {t("rarity")}
          </p>
          <div
            role="group"
            aria-labelledby="filter-rarity-label"
            className="flex flex-wrap items-center gap-1.5"
          >
            <button
              type="button"
              aria-pressed={!rarity}
              onClick={() => onUpdateFilters(query, "", sort)}
              className={chipBase}
            >
              <span>{t("all")}</span>
              <span
                className={`text-[0.8125rem] tabular-nums ${
                  !rarity ? "text-accent" : "text-muted"
                }`}
              >
                {items.length}
              </span>
            </button>
            {rarityOrder.map((key) => {
              const selected = rarity === key;
              return (
                <button
                  key={key}
                  type="button"
                  aria-pressed={selected}
                  onClick={() =>
                    onUpdateFilters(query, selected ? "" : key, sort)
                  }
                  className={chipBase}
                >
                  <span className={selected ? "" : rarityTextColors[key]}>
                    {en ? key : rarityLabels[key]}
                  </span>
                  <span
                    className={`text-[0.8125rem] tabular-nums ${
                      selected ? "text-accent" : "text-muted"
                    }`}
                  >
                    {rarityCounts[key]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <div className="mt-4 mb-3 flex min-h-9 flex-wrap items-center justify-between gap-2">
        <p
          role="status"
          aria-live="polite"
          className="text-sm font-medium text-muted tabular-nums"
        >
          {t("relics")}{" "}
          <span className="font-bold text-accent">{resultCount}</span>
          {t("count")}
        </p>
        {hasFilter ? (
          <button
            type="button"
            onClick={onReset}
            className="inline-flex min-h-9 items-center rounded-[2px] border border-[#b9995c88] bg-[#131e30aa] px-3 py-1 text-[0.8125rem] font-semibold text-parchment transition-colors hover:border-highlight hover:bg-[#1e2f4dcc] hover:text-title desktop:text-sm"
          >
            {t("reset")}
          </button>
        ) : null}
      </div>
    </>
  );
}
