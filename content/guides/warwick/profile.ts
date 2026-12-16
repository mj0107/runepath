import cards from "./cards.json";
import preview from "./preview.generated.json";
import { championProfile } from "../edition";
export const profile = championProfile({
  cards,
  preview,
  ...({
    slug: "warwick",
    style: "공격형",
    difficulty: 1,
    viewport: [495, 1024, 1076, 956],
  } as const),
});
