import cards from "./cards.json";
import preview from "./preview.generated.json";
import { championProfile } from "../edition";
export const profile = championProfile({
  cards,
  preview,
  ...({
    slug: "annie",
    style: "밸런스",
    difficulty: 2,
    viewport: [180, 1024, 1649, 850],
  } as const),
});
