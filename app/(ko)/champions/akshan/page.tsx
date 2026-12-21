import { ChampionGuide, guideMetadata } from "@/app/champions/_components/champion-guide";
import { profile } from "@/content/guides/akshan/profile";
import guide from "@/content/guides/akshan/guide";
import { sky } from "@/content/guides/akshan/game-data";
export const metadata = guideMetadata(profile, guide);
export default function Page() {
  return <ChampionGuide profile={profile} guide={guide} sky={sky} />;
}
