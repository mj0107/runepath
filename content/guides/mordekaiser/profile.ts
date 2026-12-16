import cards from "./cards.json";
import preview from "./preview.generated.json";
import { championProfile } from "../edition";
export const profile = championProfile({
  cards,
  preview,
  ...({
    slug: "mordekaiser",
    style: "콤보",
    difficulty: 3,
    viewport: [812, 802, 634, 379],
  } as const),
});
