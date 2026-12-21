import { ChampionGuide, guideMetadata } from "@/app/champions/_components/champion-guide";
import { profile } from "@/content/guides/elder-dragon/profile";
import guide from "@/content/guides/elder-dragon/guide";
import { sky } from "@/content/guides/elder-dragon/game-data";
export const metadata = guideMetadata(profile, guide);
export default function Page() {
  return <ChampionGuide profile={profile} guide={guide} sky={sky} />;
}
