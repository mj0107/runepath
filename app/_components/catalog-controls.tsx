import { useUi } from "@/app/_components/locale";
import { useRef, type ReactNode } from "react";

type SearchProps = {
  query: string;
  onQuery: (value: string) => void;
  onSearchBlur?: () => void;
  label: string;
  placeholder: string;
};

export function CatalogSearch({
  query,
  onQuery,
  onSearchBlur,
  label,
  placeholder,
}: SearchProps) {
  const { t } = useUi();
  const input = useRef<HTMLInputElement>(null);
  return (
    <div className="relative min-w-0 flex-1">
      <svg
        aria-hidden="true"
        viewBox="0 0 20 20"
        fill="none"
        className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ornament"
      >
        <circle
          cx="8.5"
          cy="8.5"
          r="5.5"
          stroke="currentColor"
          strokeWidth="1.75"
        />
        <path
          d="m13 13 4 4"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
        />
      </svg>
      <input
        ref={input}
        type="search"
        value={query}
        onChange={(e) => onQuery(e.target.value)}
        onBlur={onSearchBlur}
        onKeyDown={(e) => {
          if (e.key === "Escape" && query) {
            onQuery("");
          }
        }}
        placeholder={placeholder}
        aria-label={label}
        className="min-h-11 w-full rounded-[2px] border border-edge bg-[#08101acc] py-2 ps-9 pe-9 text-base text-[#f5efe2] placeholder-muted transition-colors focus:border-highlight desktop:min-h-10 desktop:py-1.5 desktop:text-sm [&::-webkit-search-cancel-button]:hidden"
      />
      {query ? (
        <button
          type="button"
          aria-label={t("clear")}
          onClick={() => {
            input.current?.focus();
            onQuery("");
          }}
          className="absolute end-1 top-1/2 flex size-9 -translate-y-1/2 items-center justify-center rounded-[2px] text-muted transition-colors hover:text-title"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 16 16"
            fill="none"
            className="size-4"
          >
            <path
              d="m4 4 8 8M12 4l-8 8"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
            />
          </svg>
        </button>
      ) : null}
    </div>
  );
}

export function CatalogControls<T extends string>({
  query,
  onQuery,
  onSearchBlur,
  label,
  placeholder,
  sort,
  sortLabels,
  onSort,
  children,
}: SearchProps & {
  sort: T;
  sortLabels: Record<T, string>;
  onSort: (value: T) => void;
  children?: ReactNode;
}) {
  const { t } = useUi();
  return (
    <div className="grid gap-2.5 sm:flex sm:items-center">
      <CatalogSearch
        query={query}
        onQuery={onQuery}
        onSearchBlur={onSearchBlur}
        label={label}
        placeholder={placeholder}
      />
      <div className="flex min-w-0 gap-2.5">
        {children}
        <div className="relative min-w-0 flex-1 sm:w-44 sm:flex-none">
          <select
            aria-label={t("sort")}
            value={sort}
            onChange={(e) => onSort(e.target.value as T)}
            className="min-h-11 w-full appearance-none rounded-[2px] border border-edge bg-[#08101acc] py-2 ps-3 pe-8 text-base font-semibold text-[#f5efe2] transition-colors hover:border-highlight focus:border-highlight desktop:min-h-10 desktop:py-1.5 desktop:text-sm"
          >
            {(Object.keys(sortLabels) as T[]).map((key) => (
              <option
                key={key}
                value={key}
                className="bg-[#0b1420] text-[#f5efe2]"
              >
                {sortLabels[key]}
              </option>
            ))}
          </select>
          <svg
            aria-hidden="true"
            viewBox="0 0 16 16"
            fill="none"
            className="pointer-events-none absolute end-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ornament"
          >
            <path
              d="m4 6 4 4 4-4"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}

export function EmptyResults({
  message,
  action,
  onReset,
}: {
  message: string;
  action: string;
  onReset: () => void;
}) {
  const { t } = useUi();
  return (
    <div className="col-span-full rounded-[2px] border border-[#b9995c44] bg-[#0e1624aa] px-4 py-8 text-center text-base">
      <p className="break-keep [overflow-wrap:anywhere]">{message}</p>
      <p className="mt-1.5 text-sm text-muted">{t("filterHint")}</p>
      <button
        type="button"
        className="game-button mx-auto mt-4 block px-4 py-3"
        onClick={onReset}
      >
        {action}
      </button>
    </div>
  );
}
