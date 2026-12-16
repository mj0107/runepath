import cards from "./cards.json";
import preview from "./preview.generated.json";
import { championProfile } from "../edition";
export const profile = championProfile({
  cards,
  preview,
  ...({
    slug: "evelynn",
    style: "콤보",
    difficulty: 3,
    viewport: [490, 996, 1215, 863],
  } as const),
});
