import { ChampionGuide, guideMetadata } from "../_components/champion-guide";
import { profile } from "@/content/guides/fiddlesticks/profile";
import * as guide from "@/content/guides/fiddlesticks/guide";
import * as sky from "@/content/guides/fiddlesticks/game-data";
export const metadata = guideMetadata(profile.name);
export default function Page() {
  return (
    <ChampionGuide
      profile={profile}
      guide={guide}
      sky={{ powers: sky.powers, positions: sky.positions, bonus: sky.bonus }}
    />
  );
}
