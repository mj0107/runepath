import cards from "./cards.json";
import preview from "./preview.generated.json";
import { championProfile } from "../edition";
export const profile = championProfile({
  cards,
  preview,
  ...({
    slug: "aurelion-sol",
    style: "방어형",
    difficulty: 2,
    viewport: [567, 789, 923, 450],
  } as const),
});
