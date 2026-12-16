import cards from "./cards.json";
import preview from "./preview.generated.json";
import { championProfile } from "../edition";
export const profile = championProfile({
  cards,
  preview,
  ...({
    slug: "jinx",
    style: "공격형",
    difficulty: 1,
    viewport: [238, 788, 1500, 650],
  } as const),
});
