import RelicsPage from "@/app/_components/relics-page";
import { pageMetadata } from "@/app/site";
import { StructuredData } from "@/app/_components/structured-data";

export const metadata = pageMetadata(
  "/relics",
  "Relic Directory",
  "Browse relic effects, recommended champions and builds in The Path of Champions.",
  true,
);

export default function Page() {
  return (
    <>
      <StructuredData path="/relics" name="Relic Directory" en />
      <RelicsPage en />
    </>
  );
}
