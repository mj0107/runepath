import { ChampionGuide, guideMetadata } from "@/app/champions/_components/champion-guide";
import { profile } from "@/content/guides/tahm-kench/profile";
import guide from "@/content/guides/tahm-kench/guide";
import { sky } from "@/content/guides/tahm-kench/game-data";
export const metadata = guideMetadata(profile, guide);
export default function Page() {
  return <ChampionGuide profile={profile} guide={guide} sky={sky} />;
}
