import { ChampionGuide, guideMetadata } from "@/app/champions/_components/champion-guide";
import { profile } from "@/content/guides/miss-fortune/profile";
import guide from "@/content/guides/miss-fortune/guide";
import { sky } from "@/content/guides/miss-fortune/game-data";
export const metadata = guideMetadata(profile, guide);
export default function Page() {
  return <ChampionGuide profile={profile} guide={guide} sky={sky} />;
}
