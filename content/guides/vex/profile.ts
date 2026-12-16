import cards from "./cards.json";
import preview from "./preview.generated.json";
import { championProfile } from "../edition";
export const profile = championProfile({
  cards,
  preview,
  ...({
    slug: "vex",
    style: "방어형",
    difficulty: 3,
    viewport: [371, 1024, 1430, 1024],
  } as const),
});
