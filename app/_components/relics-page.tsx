import { Suspense } from "react";

import { getRelicDirectory } from "@/app/relics/data";
import {
  RelicDirectory,
  RelicDirectoryFallback,
} from "@/app/relics/_components/relic-directory";

export default async function RelicsPage({ en = false }: { en?: boolean }) {
  const { items, relicNames } = await getRelicDirectory(en);

  return (
    <Suspense
      fallback={
        <RelicDirectoryFallback items={items} relicNames={relicNames} />
      }
    >
      <RelicDirectory items={items} relicNames={relicNames} />
    </Suspense>
  );
}
