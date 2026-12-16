import cards from "./cards.json";
import preview from "./preview.generated.json";
import { championProfile } from "../edition";
export const profile = championProfile({
  cards,
  preview,
  ...({
    slug: "kayn",
    style: "밸런스",
    difficulty: 2,
    viewport: [914, 967, 702, 389],
  } as const),
});
