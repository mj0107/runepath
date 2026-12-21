import { ChampionGuide, guideMetadata } from "@/app/champions/_components/champion-guide";
import { profile } from "@/content/guides/samira/profile";
import guide from "@/content/guides/samira/guide";
import { sky } from "@/content/guides/samira/game-data";
export const metadata = guideMetadata(profile.name);
export default function Page() {
  return <ChampionGuide profile={profile} guide={guide} sky={sky} />;
}
