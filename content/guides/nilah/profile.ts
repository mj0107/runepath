import cards from "./cards.json";
import preview from "./preview.generated.json";
import { championProfile } from "../edition";
export const profile = championProfile({
  cards,
  preview,
  ...({
    slug: "nilah",
    style: "공격형",
    difficulty: 2,
    viewport: [672, 855, 754, 522],
  } as const),
});
