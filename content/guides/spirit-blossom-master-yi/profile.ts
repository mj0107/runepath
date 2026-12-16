import cards from "./cards.json";
import preview from "./preview.generated.json";
import { championProfile } from "../edition";
export const profile = championProfile({
  cards,
  preview,
  ...({
    slug: "spirit-blossom-master-yi",
    style: "콤보",
    difficulty: 2,
    viewport: [187, 935, 1341, 912],
  } as const),
});
