import cards from "./cards.json";
import preview from "./preview.generated.json";
import { championProfile } from "../edition";
export const profile = championProfile({
  cards,
  preview,
  ...({
    slug: "spirit-blossom-ahri",
    style: "밸런스",
    difficulty: 3,
    viewport: [145, 1024, 1858, 941],
  } as const),
});
