import cards from "./cards.json";
import preview from "./preview.generated.json";
import { championProfile } from "../edition";
export const profile = championProfile({
  cards,
  preview,
  ...({
    slug: "ekko",
    style: "콤보",
    difficulty: 3,
    viewport: [284, 848, 1460, 779],
  } as const),
});
