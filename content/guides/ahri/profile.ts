import cards from "./cards.json";
import preview from "./preview.generated.json";
import { championProfile } from "../edition";
export const profile = championProfile({
  cards,
  preview,
  ...({
    slug: "ahri",
    style: "콤보",
    difficulty: 3,
    viewport: [159, 974, 1586, 810],
  } as const),
});
