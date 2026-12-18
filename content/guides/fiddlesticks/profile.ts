import preview from "./preview.generated.json";
import type { Profile } from "../types";
import cards from "./cards.json";

export const profile = {
  slug: "fiddlesticks",
  name: "피들스틱",
  title: "오래된 공포",
  region: "Runeterra",
  style: "특수",
  difficulty: 2,
  crop: "scale-[1.45] object-[75%_center]",
  viewport: [320, 1024, 1640, 740],
  cards,
  preview,
} satisfies Profile;
