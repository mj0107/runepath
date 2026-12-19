import { Suspense } from "react";
import { getCatalogChampions } from "./catalog-data";
import { CatalogFallback, CatalogView } from "./_components/catalog-view";

export const metadata = { alternates: { canonical: "/" } };

export default async function Home() {
  const items = await getCatalogChampions();

  return (
    <Suspense fallback={<CatalogFallback items={items} />}>
      <CatalogView items={items} />
    </Suspense>
  );
}
