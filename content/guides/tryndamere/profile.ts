import cards from "./cards.json";
import preview from "./preview.generated.json";
import { championProfile } from "../edition";
export const profile = championProfile({
  cards,
  preview,
  ...({
    slug: "tryndamere",
    style: "공격형",
    difficulty: 2,
    viewport: [137, 901, 1894, 880],
  } as const),
});
