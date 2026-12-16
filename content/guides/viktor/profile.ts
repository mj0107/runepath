import cards from "./cards.json";
import preview from "./preview.generated.json";
import { championProfile } from "../edition";
export const profile = championProfile({
  cards,
  preview,
  ...({
    slug: "viktor",
    style: "콤보",
    difficulty: 3,
    viewport: [540, 1020, 1267, 978],
  } as const),
});
