import cards from "./cards.json";
import preview from "./preview.generated.json";
import { championProfile } from "../edition";
export const profile = championProfile({
  cards,
  preview,
  ...({
    slug: "nasus",
    style: "밸런스",
    difficulty: 2,
    viewport: [210, 861, 1675, 854],
  } as const),
});
