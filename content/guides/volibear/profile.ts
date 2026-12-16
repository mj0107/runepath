import cards from "./cards.json";
import preview from "./preview.generated.json";
import { championProfile } from "../edition";
export const profile = championProfile({
  cards,
  preview,
  ...({
    slug: "volibear",
    style: "방어형",
    difficulty: 1,
    viewport: [294, 1020, 1489, 871],
  } as const),
});
