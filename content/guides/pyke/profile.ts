import cards from "./cards.json";
import preview from "./preview.generated.json";
import { championProfile } from "../edition";
export const profile = championProfile({
  cards,
  preview,
  ...({
    slug: "pyke",
    style: "콤보",
    difficulty: 2,
    viewport: [162, 974, 1554, 908],
  } as const),
});
