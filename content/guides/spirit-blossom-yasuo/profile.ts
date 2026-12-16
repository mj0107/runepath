import cards from "./cards.json";
import preview from "./preview.generated.json";
import { championProfile } from "../edition";
export const profile = championProfile({
  cards,
  preview,
  ...({
    slug: "spirit-blossom-yasuo",
    style: "콤보",
    difficulty: 3,
    viewport: [75, 1005, 1915, 1005],
  } as const),
});
