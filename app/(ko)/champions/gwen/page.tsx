import { ChampionGuide, guideMetadata } from "@/app/champions/_components/champion-guide";
import { profile } from "@/content/guides/gwen/profile";
import guide from "@/content/guides/gwen/guide";
import { sky } from "@/content/guides/gwen/game-data";
export const metadata = guideMetadata(profile.name);
export default function Page() {
  return <ChampionGuide profile={profile} guide={guide} sky={sky} />;
}
