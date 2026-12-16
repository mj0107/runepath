import cards from "./cards.json";
import preview from "./preview.generated.json";
import { championProfile } from "../edition";
export const profile = championProfile({
  cards,
  preview,
  ...({
    slug: "jack",
    style: "콤보",
    difficulty: 3,
    viewport: [876, 851, 587, 587],
  } as const),
});
