import cards from "./cards.json";
import preview from "./preview.generated.json";
import { championProfile } from "../edition";
export const profile = championProfile({
  cards,
  preview,
  ...({
    slug: "anivia",
    style: "방어형",
    difficulty: 2,
    viewport: [267, 1020, 1543, 811],
  } as const),
});
