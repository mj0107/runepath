import cards from "./cards.json";
import preview from "./preview.generated.json";
import { championProfile } from "../edition";
export const profile = championProfile({
  cards,
  preview,
  ...({
    slug: "vi",
    style: "밸런스",
    difficulty: 2,
    viewport: [317, 971, 1533, 947],
  } as const),
});
