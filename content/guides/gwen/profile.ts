import cards from "./cards.json";
import preview from "./preview.generated.json";
import { championProfile } from "../edition";
export const profile = championProfile({
  cards,
  preview,
  ...({
    slug: "gwen",
    style: "콤보",
    difficulty: 2,
    viewport: [124, 889, 1623, 889],
  } as const),
});
