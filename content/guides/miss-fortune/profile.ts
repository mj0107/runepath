import cards from "./cards.json";
import preview from "./preview.generated.json";
import { championProfile } from "../edition";
export const profile = championProfile({
  cards,
  preview,
  ...({
    slug: "miss-fortune",
    style: "공격형",
    difficulty: 1,
    viewport: [344, 1024, 1323, 1024],
  } as const),
});
