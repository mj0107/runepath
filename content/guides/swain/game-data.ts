import abilityData from "@/content/glossary/powers.generated.json";
import items from "@/content/glossary/items.generated.json";

const powerIds = [
  "P0412",
  "P0411",
  "P0410",
  "P0085",
  "P0067",
  "P0471",
] as const;
export const powers = powerIds.map((id) => {
  const { name, effect } = abilityData[id];
  return [id, name, effect] as const;
});

// 위키 원본의 왼쪽 아래가 좌표 원점이다. 별이 모여 있는 영역만 보여 준다.
export const positions = [
  [1189, 295],
  [1287, 356],
  [1336, 425],
  [1259, 552],
  [1126, 750],
  [1545, 873],
  [1427, 491],
  [1605, 439],
  [1362, 870],
  [1348, 653],
  [1110, 460],
  [1623, 724],
  [1689, 604],
  [1194, 905],
  [1025, 632],
];
function itemBonus(target: string, id: keyof typeof items) {
  const { name, effect } = items[id];
  return [target, name + "\n" + effect] as const;
}

const bonus = [
  ["넥서스와 골드", "넥서스 체력 +10 / 시작 골드 +100"],
  itemBonus("지원 챔피언", "I0067"),
  itemBonus("성난 화염불꽃", "I0079"),
  itemBonus("모험 중 얻은 주문", "I0116"),
  itemBonus("발끝 회전", "I0063"),
  ["지원 카드", "추가 아이템 +1"],
  ["보상 확률", "서사급 아이템 및 능력 +5% / 전설급 능력 +1%"],
  ["녹서스 챔피언", "시작 골드 +50"],
  ["녹서스 챔피언", "경험치 +100%"],
];
export const stars = [
  ...powers.map(([, name, effect]) => [name, effect]),
  ...bonus,
];
