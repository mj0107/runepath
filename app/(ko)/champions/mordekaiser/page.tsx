import { ChampionGuide, guideMetadata } from "@/app/champions/_components/champion-guide";
import { profile } from "@/content/guides/mordekaiser/profile";
import guide from "@/content/guides/mordekaiser/guide";
import { sky } from "@/content/guides/mordekaiser/game-data";
export const metadata = guideMetadata(profile.name);
export default function Page() {
  return <ChampionGuide profile={profile} guide={guide} sky={sky} />;
}
