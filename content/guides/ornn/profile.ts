import cards from "./cards.json";
import preview from "./preview.generated.json";
import { championProfile } from "../edition";
export const profile = championProfile({
  cards,
  preview,
  ...({
    slug: "ornn",
    style: "방어형",
    difficulty: 2,
    viewport: [534, 923, 899, 379],
  } as const),
});
