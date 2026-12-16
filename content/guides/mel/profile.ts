import cards from "./cards.json";
import preview from "./preview.generated.json";
import { championProfile } from "../edition";
export const profile = championProfile({
  cards,
  preview,
  ...({
    slug: "mel",
    style: "콤보",
    difficulty: 3,
    viewport: [592, 803, 787, 787],
  } as const),
});
