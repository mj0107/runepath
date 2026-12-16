import type { Profile } from "../types";
import cards from "./cards.json";
import preview from "./preview.generated.json";
export const profile = {
  slug: "swain",
  name: "스웨인",
  title: "녹서스 대장군",
  region: "Noxus",
  style: "밸런스",
  difficulty: 3,
  crop: "scale-[1.85] object-[77%_center] origin-[50%_5%]",
  viewport: [960, 970, 800, 800],
  cards,
  aliases: { "까마귀 군대": "스웨인의 까마귀 군대" },
  preview,
} satisfies Profile;
