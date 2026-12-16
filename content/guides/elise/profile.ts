import cards from "./cards.json";
import preview from "./preview.generated.json";
import { championProfile } from "../edition";
export const profile = championProfile({
  cards,
  preview,
  ...({
    slug: "elise",
    style: "공격형",
    difficulty: 1,
    viewport: [75, 1024, 1826, 1024],
  } as const),
});
