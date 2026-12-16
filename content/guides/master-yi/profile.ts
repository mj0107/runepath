import cards from "./cards.json";
import preview from "./preview.generated.json";
import { championProfile } from "../edition";
export const profile = championProfile({
  cards,
  preview,
  ...({
    slug: "master-yi",
    style: "콤보",
    difficulty: 2,
    viewport: [1338, 937, 356, 356],
  } as const),
});
