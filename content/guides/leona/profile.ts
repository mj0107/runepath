import cards from "./cards.json";
import preview from "./preview.generated.json";
import { championProfile } from "../edition";
export const profile = championProfile({
  cards,
  preview,
  ...({
    slug: "leona",
    style: "밸런스",
    difficulty: 1,
    viewport: [414, 845, 1212, 818],
  } as const),
});
