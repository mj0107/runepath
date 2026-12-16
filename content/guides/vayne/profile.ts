import cards from "./cards.json";
import preview from "./preview.generated.json";
import { championProfile } from "../edition";
export const profile = championProfile({
  cards,
  preview,
  ...({
    slug: "vayne",
    style: "공격형",
    difficulty: 2,
    viewport: [215, 952, 1476, 866],
  } as const),
});
