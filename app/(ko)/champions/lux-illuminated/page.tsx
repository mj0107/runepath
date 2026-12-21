import { ChampionGuide, guideMetadata } from "@/app/champions/_components/champion-guide";
import { profile } from "@/content/guides/lux-illuminated/profile";
import guide from "@/content/guides/lux-illuminated/guide";
import { sky } from "@/content/guides/lux-illuminated/game-data";
export const metadata = guideMetadata(profile.name);
export default function Page() {
  return <ChampionGuide profile={profile} guide={guide} sky={sky} />;
}
