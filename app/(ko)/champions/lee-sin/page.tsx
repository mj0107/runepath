import { ChampionGuide, guideMetadata } from "@/app/champions/_components/champion-guide";
import { profile } from "@/content/guides/lee-sin/profile";
import guide from "@/content/guides/lee-sin/guide";
import { sky } from "@/content/guides/lee-sin/game-data";
export const metadata = guideMetadata(profile, guide);
export default function Page() {
  return <ChampionGuide profile={profile} guide={guide} sky={sky} />;
}
