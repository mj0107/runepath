import cards from "./cards.json";
import preview from "./preview.generated.json";
import { championProfile } from "../edition";
export const profile = championProfile({
  cards,
  preview,
  ...({
    slug: "gnar",
    style: "밸런스",
    difficulty: 2,
    viewport: [1021, 810, 419, 419],
  } as const),
});
