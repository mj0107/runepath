import RelicsPage from "@/app/_components/relics-page";
import { englishMetadata } from "../i18n";
export const metadata = englishMetadata(
  "/relics",
  "Relic directory",
  "Browse relic effects, recommended champions and builds in The Path of Champions.",
);
export default function Page() {
  return <RelicsPage en />;
}
