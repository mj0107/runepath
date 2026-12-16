import cards from "./cards.json";
import preview from "./preview.generated.json";
import { championProfile } from "../edition";
export const profile = championProfile({
  cards,
  preview,
  ...({
    slug: "darius",
    style: "공격형",
    difficulty: 1,
    viewport: [218, 999, 1496, 999],
  } as const),
});
