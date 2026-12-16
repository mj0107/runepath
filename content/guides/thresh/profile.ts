import cards from "./cards.json";
import preview from "./preview.generated.json";
import { championProfile } from "../edition";
export const profile = championProfile({
  cards,
  preview,
  ...({
    slug: "thresh",
    style: "밸런스",
    difficulty: 2,
    viewport: [429, 883, 1439, 873],
  } as const),
});
