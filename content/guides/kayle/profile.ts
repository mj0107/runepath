import cards from "./cards.json";
import preview from "./preview.generated.json";
import { championProfile } from "../edition";
export const profile = championProfile({
  cards,
  preview,
  ...({
    slug: "kayle",
    style: "밸런스",
    difficulty: 1,
    viewport: [338, 1020, 1577, 843],
  } as const),
});
