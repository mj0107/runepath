import cards from "./cards.json";
import preview from "./preview.generated.json";
import { championProfile } from "../edition";
export const profile = championProfile({
  cards,
  preview,
  ...({
    slug: "yuumi",
    style: "밸런스",
    difficulty: 3,
    viewport: [264, 934, 1086, 823],
  } as const),
});
