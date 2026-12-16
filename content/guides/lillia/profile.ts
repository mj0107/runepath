import cards from "./cards.json";
import preview from "./preview.generated.json";
import { championProfile } from "../edition";
export const profile = championProfile({
  cards,
  preview,
  ...({
    slug: "lillia",
    style: "콤보",
    difficulty: 2,
    viewport: [214, 1014, 1359, 951],
  } as const),
});
