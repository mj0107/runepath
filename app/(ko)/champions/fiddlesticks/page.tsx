import { ChampionGuide, guideMetadata } from "@/app/champions/_components/champion-guide";
import { profile } from "@/content/guides/fiddlesticks/profile";
import * as guide from "@/content/guides/fiddlesticks/guide";
import { sky } from "@/content/guides/fiddlesticks/game-data";
export const metadata = guideMetadata(profile, guide);
export default function Page() {
  return <ChampionGuide profile={profile} guide={guide} sky={sky} />;
}
