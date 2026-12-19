import { Suspense } from "react";
import { pageTitle } from "../site";
import { getRelicDirectory } from "./data";
import {
  RelicDirectory,
  RelicDirectoryFallback,
} from "./_components/relic-directory";

export const metadata = {
  alternates: { canonical: "/relics" },
  title: pageTitle("유물 도감"),
  description:
    "챔피언의 길 유물별 추천 챔피언과 추천 유물 조합을 찾아보세요.",
};

export default async function RelicsPage() {
  const { items, relicNames } = await getRelicDirectory();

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
