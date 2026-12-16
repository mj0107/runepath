import cards from "./cards.json";
import preview from "./preview.generated.json";
import { championProfile } from "../edition";
export const profile = championProfile({
  cards,
  preview,
  ...({
    slug: "spirit-blossom-teemo",
    style: "특수",
    difficulty: 3,
    viewport: [733, 985, 956, 828],
  } as const),
});
