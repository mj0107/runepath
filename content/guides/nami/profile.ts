import cards from "./cards.json";
import preview from "./preview.generated.json";
import { championProfile } from "../edition";
export const profile = championProfile({
  cards,
  preview,
  ...({
    slug: "nami",
    style: "콤보",
    difficulty: 3,
    viewport: [572, 851, 342, 342],
  } as const),
});
