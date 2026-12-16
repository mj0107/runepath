import cards from "./cards.json";
import preview from "./preview.generated.json";
import { championProfile } from "../edition";
export const profile = championProfile({
  cards,
  preview,
  ...({
    slug: "spirit-blossom-evelynn",
    style: "밸런스",
    difficulty: 2,
    viewport: [76, 997, 1833, 885],
  } as const),
});
