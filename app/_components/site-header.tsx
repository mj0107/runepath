import Link from "next/link";
import { Brand } from "./brand";

type Props = {
  active?: "champions" | "relics";
  onReset?: () => void;
};

const activeClass =
  "selection-line inline-flex min-h-9 shrink-0 items-center rounded-[2px] border border-highlight bg-linear-to-b from-[#324c7e] to-[#182233] px-2.5 py-1.5 text-[0.8125rem] font-semibold text-accent shadow-[inset_0_1px_0_#fff1be38] min-[380px]:px-3 min-[380px]:text-sm";

const inactiveClass =
  "inline-flex min-h-9 shrink-0 items-center rounded-[2px] border border-[#b9995c88] bg-[#131e30aa] px-2.5 py-1.5 text-[0.8125rem] font-semibold text-parchment transition-[border-color,background-color,color] duration-150 ease-out hover:border-highlight hover:bg-[#1e2f4dcc] hover:text-title min-[380px]:px-3 min-[380px]:text-sm";

const brandClass =
  "inline-flex shrink-0 text-base transition-opacity duration-150 ease-out hover:opacity-85 min-[360px]:text-xl min-[400px]:text-2xl desktop:text-[1.875rem]";

export function SiteHeader({ active, onReset }: Props) {
  return (
    <header className="sticky top-0 z-30 flex min-h-(--header-h) flex-none items-center border-b border-[#b9995c55] bg-[#0b1420e6] shadow-[0_6px_14px_#0003] backdrop-blur-sm">
      <div className="catalog-width flex flex-wrap items-center justify-between gap-x-2 gap-y-2 py-2.5 desktop:py-3">
        {active === "champions" && onReset ? (
          <button
            type="button"
            aria-label="runepath 전체 목록 보기"
            onClick={onReset}
            className={brandClass}
          >
            <Brand />
          </button>
        ) : (
          <Link
            href="/"
            aria-label="runepath 챔피언 목록으로 이동"
            className={brandClass}
          >
            <Brand />
          </Link>
        )}

        <nav aria-label="주요 메뉴" className="flex shrink-0 items-center gap-1.5">
          {active === "champions" ? (
            <button
              type="button"
              aria-current="page"
              onClick={onReset}
              className={activeClass}
            >
              챔피언 목록
            </button>
          ) : (
            <Link href="/" className={inactiveClass}>
              챔피언 목록
            </Link>
          )}
          {active === "relics" ? (
            <button
              type="button"
              aria-current="page"
              onClick={onReset}
              className={activeClass}
            >
              유물 도감
            </button>
          ) : (
            <Link href="/relics" className={inactiveClass}>
              유물 도감
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}
