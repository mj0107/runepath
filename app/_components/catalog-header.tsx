import Link from "next/link";
import { Brand } from "./brand";
import { RegionFilter } from "./region-filter";

type SearchProps = {
  query: string;
  onSearch: (value: string) => void;
  onSearchBlur?: () => void;
};
function ChampionSearch({ query, onSearch, onSearchBlur }: SearchProps) {
  return (
    <label className="relative flex min-w-0 flex-1 items-center desktop:max-w-sm">
      <input
        type="search"
        name="q"
        placeholder="이름 검색 (예: 아리)"
        aria-label="챔피언 검색"
        value={query}
        onChange={(event) => onSearch(event.target.value)}
        onBlur={onSearchBlur}
        className="min-h-11 w-full min-w-0 appearance-none rounded-[2px] border border-[#e6ac5b] bg-[#16191b30] px-3 py-2 shadow-[inset_0_2px_5px_#e89b404a,0_-1px_4px_#ea9b4555] placeholder:text-[#b8b0a0] desktop:min-h-10"
      />
      {!query && (
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute end-3 w-4"
          viewBox="0 0 24 24"
        >
          <circle cx="10" cy="10" r="7" />
          <path d="m15 15 6 7" />
        </svg>
      )}
    </label>
  );
}

type Props = SearchProps & {
  count: number;
  onReset: () => void;
  region: string;
  onRegionChange: (region: string) => void;
};
export function CatalogHeader({
  count,
  onReset,
  query,
  onSearch,
  onSearchBlur,
  region,
  onRegionChange,
}: Props) {
  return (
    <header className="relative z-10 flex-none border-b border-[#b9995c55] bg-[#0b1420e6] shadow-[0_6px_14px_#0003]">
      <div className="catalog-width flex flex-col gap-3 py-3.5 desktop:flex-row desktop:items-center desktop:justify-between desktop:gap-5 desktop:py-4">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 desktop:shrink-0 desktop:gap-5">
          <button
            type="button"
            aria-label="runepath 전체 목록 보기"
            onClick={onReset}
            className="inline-flex text-2xl desktop:text-[1.875rem]"
          >
            <Brand />
          </button>
          <div className="flex items-center gap-2 border-s border-[#b9995c70] ps-3 desktop:ps-5">
            <h1 className="text-[0.9375rem] leading-tight font-bold text-[#efe4cd] desktop:text-lg">
              챔피언 목록
            </h1>
            <span role="status" className="text-sm text-[#edbc64] tabular-nums">
              {count}
              <span className="sr-only">명</span>
            </span>
          </div>
          <Link
            href="/relics"
            className="inline-flex min-h-11 items-center rounded-[2px] border border-[#b9995c99] bg-[#131e3099] px-2.5 py-1 text-[0.8125rem] text-[#efc578] transition-[background-color,border-color] duration-150 ease-out hover:border-[#f0ca80] hover:bg-[#1e2f4db3] desktop:min-h-9 desktop:text-sm"
          >
            유물 도감
          </Link>
        </div>
        <div className="flex min-h-11 min-w-0 items-stretch gap-3 desktop:min-h-10 desktop:w-full desktop:max-w-[34rem] desktop:flex-1 desktop:justify-end">
          <ChampionSearch
            query={query}
            onSearch={onSearch}
            onSearchBlur={onSearchBlur}
          />
          <span className="flex items-center whitespace-nowrap text-[0.8125rem] text-[#cfc7b8] desktop:mx-1 desktop:text-sm">
            이름(가나다순)
          </span>
        </div>
      </div>
      <div className="border-t border-[#b9995c26] bg-[#08101a66]">
        <div className="catalog-width py-1">
          <RegionFilter region={region} onChange={onRegionChange} />
        </div>
      </div>
    </header>
  );
}
