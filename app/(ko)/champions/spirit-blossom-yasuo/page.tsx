import { ChampionGuide, guideMetadata } from "@/app/champions/_components/champion-guide";
import { profile } from "@/content/guides/spirit-blossom-yasuo/profile";
import guide from "@/content/guides/spirit-blossom-yasuo/guide";
import { sky } from "@/content/guides/spirit-blossom-yasuo/game-data";
export const metadata = guideMetadata(profile, guide);
export default function Page() {
  return <ChampionGuide profile={profile} guide={guide} sky={sky} />;
}
