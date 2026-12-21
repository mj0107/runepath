import Home from "@/app/_components/home-page";
import { englishMetadata } from "./i18n";
export const metadata = englishMetadata(
  "/",
  "Champion guides",
  "Find Path of Champions guides by name, region or difficulty. Explore relic builds, powers and constellations.",
);
export default function Page() {
  return <Home en />;
}
