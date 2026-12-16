import cards from "./cards.json";
import preview from "./preview.generated.json";
import { championProfile } from "../edition";
export const profile = championProfile({
  cards,
  preview,
  ...({
    slug: "sett",
    style: "콤보",
    difficulty: 2,
    viewport: [71, 690, 1536, 690],
  } as const),
});
