import cards from "./cards.json";
import preview from "./preview.generated.json";
import { championProfile } from "../edition";
export const profile = championProfile({
  cards,
  preview,
  ...({
    slug: "bard",
    style: "밸런스",
    difficulty: 2,
    viewport: [892, 693, 396, 264],
  } as const),
});
