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
type Point = readonly [number, number];

// 최신 게임 화면의 왼쪽 위를 원점으로 삼는다. 선은 직접 확인한 두 노드만 연결한다.
type ReferenceMap<Key extends string> = {
  source: string;
  width: number;
  height: number;
  art?: string;
  dimArt?: boolean;
  artViewBox?: string;
  overlayPath?: string;
  note?: string;
  positions: Partial<Record<Key, Point>>;
  connections: readonly (readonly [Key, Key])[];
};

export function constellation<T extends Chart>(
  map: T,
  labels: Record<keyof T["bonuses"], readonly [string, string]>,
  reference?: ReferenceMap<(keyof T["nodes"] & string) | `@${string}`>,
) {
  const powers = starPowers(map.powerIds);
  const positions: Partial<Record<string, Point>> = reference?.positions ?? {};
  function point(key: string): Point {
    const xy = positions[key];
    if (
      !reference ||
      !xy ||
      !Number.isFinite(xy[0]) ||
      !Number.isFinite(xy[1]) ||
      xy[0] < 0 ||
      xy[0] > reference.width ||
      xy[1] < 0 ||
      xy[1] > reference.height
    ) {
      throw new Error("별자리 좌표 확인 필요 / " + key);
    }
    return xy;
  }
  function node(key: string) {
    const data = map.nodes[key];
    if (!reference) return data;
    const xy = positions[key] && point(key);
    return {
      cost: data.cost,
      position: xy ? ([xy[0], reference.height - xy[1]] as const) : null,
    };
  }
  const nodes = [
    ...powers.map(([id, name, effect]) => ({
      ...node(id),
      name,
      effect,
      category: "Power" as const,
    })),
    ...Object.entries(map.bonuses).map(([key, category]) => {
      const [name, effect] = labels[key];
      return { ...node(key), key, name, effect, category };
    }),
  ];
  return {
    powers,
    nodes,
    width: reference?.width ?? map.width,
    height: reference?.height ?? map.height,
    reference: reference && {
      source: reference.source,
      note: reference.note,
      art: reference.art,
      dimArt: reference.dimArt,
      artViewBox: reference.artViewBox,
      overlayPath: reference.overlayPath,
      landmarks: Object.keys(positions)
        .filter((key) => key.startsWith("@"))
        .map((key) => ({ label: key.slice(1), position: point(key) })),
      lines: reference.connections.map(
        ([a, b]) => [point(a), point(b)] as const,
      ),
    },
    source: map.source,
  };
}
