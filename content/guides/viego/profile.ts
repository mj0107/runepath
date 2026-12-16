import cards from "./cards.json";
import preview from "./preview.generated.json";
import { championProfile } from "../edition";
export const profile = championProfile({
  cards,
  preview,
  ...({
    slug: "viego",
    style: "콤보",
    difficulty: 2,
    viewport: [330, 1004, 1261, 541],
  } as const),
});
