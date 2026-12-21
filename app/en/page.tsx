import Home from "@/app/_components/home-page";
import { pageMetadata } from "@/app/site";
import { StructuredData } from "@/app/_components/structured-data";

export const metadata = pageMetadata(
  "/",
  "Champion Guides",
  "Find Path of Champions guides by name, region or difficulty. Explore relic builds, powers and constellations.",
  true,
);

export default function Page() {
  return (
    <>
      <StructuredData path="/" name="Champion Guides" en />
      <Home en />
    </>
  );
}
