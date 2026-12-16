import cards from "./cards.json";
import preview from "./preview.generated.json";
import { championProfile } from "../edition";
export const profile = championProfile({
  cards,
  preview,
  ...({
    slug: "akshan",
    style: "콤보",
    difficulty: 2,
    viewport: [538, 1010, 954, 954],
  } as const),
});
