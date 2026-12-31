import cards from "./cards.json";
import preview from "./preview.generated.json";
import { championProfile } from "../edition";
export const profile = championProfile({
  cards,
  aliases: { 안개: "잠식하는 안개" },
  preview,
  ...({
    slug: "viego",
    style: "콤보",
    difficulty: 2,
    viewport: [330, 1004, 1261, 541],
  } as const),
});
