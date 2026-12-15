import dcinsideNoxus from "./dcinside/noxus.json";
import runeterraRelicsSwain from "./runeterra-relics/swain.json";
import redditProgression from "./reddit/progression.json";
import redditSpending from "./reddit/spending.json";
import fandomRelics from "./fandom/relics.json";
import wikiSwain from "./wiki/swain.json";
import riotRelics from "./riot/relics.json";
import riotPowers from "./riot/powers.json";
import riotItems from "./riot/items.json";
import riotSet2 from "./riot/set2.json";

export const sources = {
  dcinsideNoxus,
  runeterraRelicsSwain,
  redditProgression,
  redditSpending,
  fandomRelics,
  wikiSwain,
  riotRelics,
  riotPowers,
  riotItems,
  riotSet2,
};
export type SourceId = keyof typeof sources;
