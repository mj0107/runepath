import { ChampionGuide, guideMetadata } from "@/app/champions/_components/champion-guide";
import { profile } from "@/content/guides/taliyah/profile";
import guide from "@/content/guides/taliyah/guide";
import { sky } from "@/content/guides/taliyah/game-data";
export const metadata = guideMetadata(profile, guide);
export default function Page() {
  return <ChampionGuide profile={profile} guide={guide} sky={sky} />;
}
