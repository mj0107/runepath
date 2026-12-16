import cards from "./cards.json";
import preview from "./preview.generated.json";
import { championProfile } from "../edition";
export const profile = championProfile({
  cards,
  preview,
  ...({
    slug: "aatrox",
    style: "콤보",
    difficulty: 3,
    viewport: [464, 1008, 1462, 897],
  } as const),
});
