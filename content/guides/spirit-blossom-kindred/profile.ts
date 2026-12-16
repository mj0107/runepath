import cards from "./cards.json";
import preview from "./preview.generated.json";
import { championProfile } from "../edition";
export const profile = championProfile({
  cards,
  preview,
  ...({
    slug: "spirit-blossom-kindred",
    style: "방어형",
    difficulty: 2,
    viewport: [32, 929, 1776, 929],
  } as const),
});
