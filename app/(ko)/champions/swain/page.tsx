import { ChampionGuide, guideMetadata } from "@/app/champions/_components/champion-guide";
import { profile } from "@/content/guides/swain/profile";
import * as guide from "@/content/guides/swain/guide";
import { sky } from "@/content/guides/swain/game-data";
export const metadata = guideMetadata(profile.name);
export default function Page() {
  return <ChampionGuide profile={profile} guide={guide} sky={sky} />;
}
