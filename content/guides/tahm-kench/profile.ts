import cards from "./cards.json";
import preview from "./preview.generated.json";
import { championProfile } from "../edition";
export const profile = championProfile({
  cards,
  preview,
  ...({
    slug: "tahm-kench",
    style: "방어형",
    difficulty: 3,
    viewport: [1153, 766, 545, 545],
  } as const),
});
