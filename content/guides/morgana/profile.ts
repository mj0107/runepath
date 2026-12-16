import cards from "./cards.json";
import preview from "./preview.generated.json";
import { championProfile } from "../edition";
export const profile = championProfile({
  cards,
  preview,
  ...({
    slug: "morgana",
    style: "방어형",
    difficulty: 3,
    viewport: [194, 884, 1641, 864],
  } as const),
});
