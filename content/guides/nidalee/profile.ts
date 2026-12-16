import cards from "./cards.json";
import preview from "./preview.generated.json";
import { championProfile } from "../edition";
export const profile = championProfile({
  cards,
  preview,
  ...({
    slug: "nidalee",
    style: "밸런스",
    difficulty: 3,
    viewport: [700, 805, 900, 322],
  } as const),
});
