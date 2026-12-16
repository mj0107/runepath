import cards from "./cards.json";
import preview from "./preview.generated.json";
import { championProfile } from "../edition";
export const profile = championProfile({
  cards,
  preview,
  ...({
    slug: "nautilus",
    style: "방어형",
    difficulty: 1,
    viewport: [292, 924, 1460, 739],
  } as const),
});
