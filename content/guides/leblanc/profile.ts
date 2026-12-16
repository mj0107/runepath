import cards from "./cards.json";
import preview from "./preview.generated.json";
import { championProfile } from "../edition";
export const profile = championProfile({
  cards,
  preview,
  ...({
    slug: "leblanc",
    style: "공격형",
    difficulty: 2,
    viewport: [851, 915, 639, 524],
  } as const),
});
