import cards from "./cards.json";
import preview from "./preview.generated.json";
import { championProfile } from "../edition";
export const profile = championProfile({
  cards,
  preview,
  ...({
    slug: "the-poro-king",
    style: "밸런스",
    difficulty: 1,
    viewport: [0, 1024, 1000, 650],
  } as const),
});
