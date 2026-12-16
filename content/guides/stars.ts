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
