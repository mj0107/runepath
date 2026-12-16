import cards from "./cards.json";
import preview from "./preview.generated.json";
import { championProfile } from "../edition";
export const profile = championProfile({
  cards,
  preview,
  ...({
    slug: "heimerdinger",
    style: "밸런스",
    difficulty: 2,
    viewport: [915, 921, 834, 776],
  } as const),
});
