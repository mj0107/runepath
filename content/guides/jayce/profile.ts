import cards from "./cards.json";
import preview from "./preview.generated.json";
import { championProfile } from "../edition";
export const profile = championProfile({
  cards,
  preview,
  ...({
    slug: "jayce",
    style: "콤보",
    difficulty: 2,
    viewport: [453, 1017, 1096, 901],
  } as const),
});
