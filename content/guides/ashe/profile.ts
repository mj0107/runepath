import cards from "./cards.json";
import preview from "./preview.generated.json";
import { championProfile } from "../edition";
export const profile = championProfile({
  cards,
  preview,
  ...({
    slug: "ashe",
    style: "밸런스",
    difficulty: 2,
    viewport: [488, 900, 1238, 900],
  } as const),
});
