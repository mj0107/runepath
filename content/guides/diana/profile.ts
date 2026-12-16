import cards from "./cards.json";
import preview from "./preview.generated.json";
import { championProfile } from "../edition";
export const profile = championProfile({
  cards,
  preview,
  ...({
    slug: "diana",
    style: "공격형",
    difficulty: 2,
    viewport: [435, 919, 756, 756],
  } as const),
});
