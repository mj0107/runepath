import { ChampionGuide, guideMetadata } from "@/app/champions/_components/champion-guide";
import { profile } from "@/content/guides/twisted-fate/profile";
import guide from "@/content/guides/twisted-fate/guide";
import { sky } from "@/content/guides/twisted-fate/game-data";
export const metadata = guideMetadata(profile, guide);
export default function Page() {
  return <ChampionGuide profile={profile} guide={guide} sky={sky} />;
}
