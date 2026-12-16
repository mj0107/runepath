import cards from "./cards.json";
import preview from "./preview.generated.json";
import { championProfile } from "../edition";
export const profile = championProfile({
  cards,
  preview,
  ...({
    slug: "vladimir",
    style: "공격형",
    difficulty: 3,
    viewport: [0, 1024, 1000, 650],
  } as const),
});
