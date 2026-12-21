import { ChampionGuide, guideMetadata } from "@/app/champions/_components/champion-guide";
import { profile } from "@/content/guides/aurelion-sol/profile";
import guide from "@/content/guides/aurelion-sol/guide";
import { sky } from "@/content/guides/aurelion-sol/game-data";
export const metadata = guideMetadata(profile, guide);
export default function Page() {
  return <ChampionGuide profile={profile} guide={guide} sky={sky} />;
}
