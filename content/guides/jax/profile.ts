import cards from "./cards.json";
import preview from "./preview.generated.json";
import { championProfile } from "../edition";
export const profile = championProfile({
  cards,
  preview,
  ...({
    slug: "jax",
    style: "공격형",
    difficulty: 3,
    viewport: [774, 972, 373, 325],
  } as const),
});
