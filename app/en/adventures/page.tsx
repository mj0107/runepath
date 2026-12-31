import { Suspense } from "react";
import WorldMap from "@/app/adventures/world-map";
import { pageMetadata } from "@/app/site";
import { StructuredData } from "@/app/_components/structured-data";

export const metadata = pageMetadata(
  "/adventures",
  "Adventure World Map",
  "Browse all 29 permanent Path of Champions adventures on the map of Runeterra, filter by rewards and regions, and track cleared rewards.",
  true,
);

export default function Page() {
  return (
    <>
      <StructuredData path="/adventures" name="Adventure World Map" en />
      <Suspense
        fallback={
          <div className="catalog-shell grid min-h-dvh place-items-center text-sm text-muted">
            Loading world map…
          </div>
        }
      >
        <WorldMap />
      </Suspense>
    </>
  );
}
