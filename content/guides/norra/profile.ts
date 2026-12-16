import cards from "./cards.json";
import preview from "./preview.generated.json";
import { championProfile } from "../edition";
export const profile = championProfile({
  cards,
  preview,
  ...({
    slug: "norra",
    style: "공격형",
    difficulty: 1,
    viewport: [573, 1024, 864, 721],
  } as const),
});
