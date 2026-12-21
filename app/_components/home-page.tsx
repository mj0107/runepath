import { Suspense } from "react";
import { getCatalogChampions } from "@/app/catalog-data";
import { CatalogFallback, CatalogView } from "@/app/_components/catalog-view";

export default async function Home({ en = false }: { en?: boolean }) {
  const items = await getCatalogChampions(en);

  return (
    <Suspense fallback={<CatalogFallback items={items} />}>
      <CatalogView items={items} />
    </Suspense>
  );
}
