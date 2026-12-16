import cards from "./cards.json";
import preview from "./preview.generated.json";
import { championProfile } from "../edition";
export const profile = championProfile({
  cards,
  preview,
  ...({
    slug: "varus",
    style: "콤보",
    difficulty: 3,
    viewport: [560, 537, 811, 304],
  } as const),
});
