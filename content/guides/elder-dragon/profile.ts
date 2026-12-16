import cards from "./cards.json";
import preview from "./preview.generated.json";
import { championProfile } from "../edition";
export const profile = championProfile({
  cards,
  preview,
  ...({
    slug: "elder-dragon",
    style: "특수",
    difficulty: 1,
    viewport: [14, 1001, 1929, 796],
  } as const),
});
