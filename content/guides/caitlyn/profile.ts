import cards from "./cards.json";
import preview from "./preview.generated.json";
import { championProfile } from "../edition";
export const profile = championProfile({
  cards,
  preview,
  ...({
    slug: "caitlyn",
    style: "방어형",
    difficulty: 2,
    viewport: [526, 953, 1281, 817],
  } as const),
});
