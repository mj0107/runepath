import cards from "./cards.json";
import preview from "./preview.generated.json";
import { championProfile } from "../edition";
export const profile = championProfile({
  cards,
  preview,
  ...({
    slug: "neeko",
    style: "공격형",
    difficulty: 2,
    viewport: [317, 978, 1347, 978],
  } as const),
});
