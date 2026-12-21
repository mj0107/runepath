import { ChampionGuide, guideMetadata } from "@/app/champions/_components/champion-guide";
import { profile } from "@/content/guides/the-poro-king/profile";
import guide from "@/content/guides/the-poro-king/guide";
import { sky } from "@/content/guides/the-poro-king/game-data";
export const metadata = guideMetadata(profile, guide);
export default function Page() {
  return <ChampionGuide profile={profile} guide={guide} sky={sky} />;
}
