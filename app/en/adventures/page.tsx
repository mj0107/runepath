import WorldMap from "@/app/adventures/world-map";
import { pageMetadata } from "@/app/site";
import { StructuredData } from "@/app/_components/structured-data";

export const metadata = pageMetadata(
  "/adventures",
  "Adventure World Map",
  "Explore Targon on the map of Runeterra and find rules, rewards and champion builds for the 10-star Zoe adventure.",
  true,
);

export default function Page() {
  return (
    <>
      <StructuredData path="/adventures" name="Adventure World Map" en />
      <WorldMap />
    </>
  );
}
