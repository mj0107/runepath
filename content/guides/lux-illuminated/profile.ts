import cards from "./cards.json";
import preview from "./preview.generated.json";
import { championProfile } from "../edition";
export const profile = championProfile({
  cards,
  preview,
  ...({
    slug: "lux-illuminated",
    style: "공격형",
    difficulty: 1,
    viewport: [208, 1024, 1596, 975],
  } as const),
});
