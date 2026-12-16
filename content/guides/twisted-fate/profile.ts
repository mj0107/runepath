import cards from "./cards.json";
import preview from "./preview.generated.json";
import { championProfile } from "../edition";
export const profile = championProfile({
  cards,
  preview,
  ...({
    slug: "twisted-fate",
    style: "콤보",
    difficulty: 3,
    viewport: [511, 1012, 977, 959],
  } as const),
});
