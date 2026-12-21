import { ChampionGuide, guideMetadata } from "@/app/champions/_components/champion-guide";
import { profile } from "@/content/guides/caitlyn/profile";
import guide from "@/content/guides/caitlyn/guide";
import { sky } from "@/content/guides/caitlyn/game-data";
export const metadata = guideMetadata(profile, guide);
export default function Page() {
  return <ChampionGuide profile={profile} guide={guide} sky={sky} />;
}
