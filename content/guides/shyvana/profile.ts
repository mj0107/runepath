import cards from "./cards.json";
import preview from "./preview.generated.json";
import { championProfile } from "../edition";
export const profile = championProfile({
  cards,
  preview,
  ...({
    slug: "shyvana",
    style: "밸런스",
    difficulty: 1,
    viewport: [603, 915, 854, 814],
  } as const),
});
