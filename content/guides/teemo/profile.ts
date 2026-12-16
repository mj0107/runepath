import cards from "./cards.json";
import preview from "./preview.generated.json";
import { championProfile } from "../edition";
export const profile = championProfile({
  cards,
  preview,
  ...({
    slug: "teemo",
    style: "콤보",
    difficulty: 2,
    viewport: [1147, 946, 782, 782],
  } as const),
});
