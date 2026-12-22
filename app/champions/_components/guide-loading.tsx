import { SiteHeader } from "@/app/_components/site-header";

export default function GuideLoading({ en = false }: { en?: boolean }) {
  return (
    <>
      <SiteHeader />
      <main className="catalog-width py-10 text-parchment">
        <p role="status">
          {en ? "Loading champion guide…" : "챔피언 공략을 불러오는 중입니다."}
        </p>
      </main>
    </>
  );
}
