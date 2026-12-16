import cards from "./cards.json";
import preview from "./preview.generated.json";
import { championProfile } from "../edition";
export const profile = championProfile({
  cards,
  preview,
  ...({
    slug: "samira",
    style: "공격형",
    difficulty: 2,
    viewport: [235, 999, 1264, 934],
  } as const),
});
