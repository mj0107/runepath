import Link from "next/link";
import { SiteHeader } from "./_components/site-header";
import { SiteFooter } from "./_components/site-footer";

export const metadata = { title: "페이지를 찾을 수 없습니다 | runepath" };

export default function NotFound() {
  return (
    <div className="catalog-shell">
      <SiteHeader />
      <div className="catalog-scroll">
        <main className="catalog-width grid flex-1 place-items-center py-16 text-center">
          <div className="text-balance break-keep">
            <p className="text-xl font-semibold tracking-widest text-ornament">404</p>
            <h1 className="mt-3 text-2xl font-bold text-title sm:text-3xl">
              페이지를 찾을 수 없습니다
            </h1>
            <p className="mt-4 leading-relaxed text-muted">
              주소를 확인하거나 챔피언 목록에서 공략을 찾아보세요.
            </p>
            <Link href="/" className="game-button mt-7 inline-block px-6 py-3 text-accent">
              챔피언 목록으로 돌아가기
            </Link>
          </div>
        </main>
        <SiteFooter />
      </div>
    </div>
  );
}
