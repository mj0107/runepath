import cards from "./cards.json";
import preview from "./preview.generated.json";
import { championProfile } from "../edition";
export const profile = championProfile({
  cards,
  preview,
  ...({
    slug: "lux",
    style: "콤보",
    difficulty: 2,
    viewport: [208, 1024, 1840, 1024],
  } as const),
});
