import { ChampionGuide, guideMetadata } from "@/app/champions/_components/champion-guide";
import { profile } from "@/content/guides/spirit-blossom-evelynn/profile";
import guide from "@/content/guides/spirit-blossom-evelynn/guide";
import { sky } from "@/content/guides/spirit-blossom-evelynn/game-data";
export const metadata = guideMetadata(profile, guide);
export default function Page() {
  return <ChampionGuide profile={profile} guide={guide} sky={sky} />;
}
