import cards from "./cards.json";
import preview from "./preview.generated.json";
import { championProfile } from "../edition";
export const profile = championProfile({
  cards,
  preview,
  ...({
    slug: "ambessa",
    style: "공격형",
    difficulty: 1,
    viewport: [165, 911, 1332, 792],
  } as const),
});
