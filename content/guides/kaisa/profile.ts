import cards from "./cards.json";
import preview from "./preview.generated.json";
import { championProfile } from "../edition";
export const profile = championProfile({
  cards,
  preview,
  ...({
    slug: "kaisa",
    style: "콤보",
    difficulty: 2,
    viewport: [240, 878, 1620, 849],
  } as const),
});
