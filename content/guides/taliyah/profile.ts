import cards from "./cards.json";
import preview from "./preview.generated.json";
import { championProfile } from "../edition";
export const profile = championProfile({
  cards,
  preview,
  ...({
    slug: "taliyah",
    style: "밸런스",
    difficulty: 3,
    viewport: [310, 926, 1109, 748],
  } as const),
});
