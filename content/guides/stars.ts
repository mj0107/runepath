import abilityData from "@/content/glossary/powers.generated.json";
import items from "@/content/glossary/items.generated.json";

export function starPowers(ids: readonly (keyof typeof abilityData)[]) {
  return ids.map(
    (id) => [id, abilityData[id].name, abilityData[id].effect] as const,
  );
}
export function itemBonus(target: string, id: keyof typeof items) {
  const { name, effect } = items[id];
  return [target, name + "\n" + effect] as const;
}

type Cost = Partial<
  Record<
    | "championFragments"
    | "fragments"
    | "starCrystals"
    | "novaCrystals"
    | "gemstones",
    number
  >
>;
type Chart = {
  width: number;
  height: number;
  source: string;
  powerIds: readonly (keyof typeof abilityData)[];
  bonuses: Record<string, "Bonus" | "Celestial" | "Rune" | "Gifts">;
  nodes: Record<
    string,
    { position: readonly [number, number] | null; cost: Cost }
  >;
};
export function constellation<T extends Chart>(
  map: T,
  labels: Record<keyof T["bonuses"], readonly [string, string]>,
  footage?: { url: string; seconds: number; scene: string },
) {
  const powers = starPowers(map.powerIds);
  const nodes = [
    ...powers.map(([id, name, effect]) => ({
      ...map.nodes[id],
      name,
      effect,
      category: "Power" as const,
    })),
    ...Object.entries(map.bonuses).map(([key, category]) => {
      const [name, effect] = labels[key];
      return { ...map.nodes[key], name, effect, category };
    }),
  ];
  return {
    powers,
    nodes,
    width: map.width,
    height: map.height,
    source: map.source,
    footage,
  };
}
