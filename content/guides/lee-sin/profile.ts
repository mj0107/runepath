import cards from "./cards.json";
import preview from "./preview.generated.json";
import { championProfile } from "../edition";
export const profile = championProfile({
  cards,
  preview,
  ...({
    slug: "lee-sin",
    style: "콤보",
    difficulty: 3,
    viewport: [782, 864, 724, 345],
  } as const),
});
