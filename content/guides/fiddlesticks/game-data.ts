import { itemBonus, starPowers } from "../stars";
import { relics } from "@/content/glossary/relics";
export const powers = starPowers([
  "P0561",
  "P0560",
  "P0559",
  "P0055",
  "P0067",
  "P0563",
]);
export const positions = [
  [1864, 626],
  [1760, 709],
  [1707, 895],
  [1567, 764],
  [1165, 584],
  [1374, 681],
  [1497, 936],
  [1413, 507],
  [1364, 807],
  [1175, 768],
  [919, 957],
  [683, 563],
  [409, 459],
  [541, 439],
  [636, 369],
];
export const bonus = [
  ["다시 받기와 골드", "다시 받기 +1 / 시작 골드 +100"],
  itemBonus("지원 챔피언", "I0151"),
  itemBonus("불길한 추적자", "I0151"),
  ["모험 중 얻은 추종자", relics.R0096.name + "\n" + relics.R0096.effect],
  itemBonus("잊혀진 두려움", "I0123"),
  ["지원 카드", "추가 아이템 +1"],
  ["보상 확률", "서사급 아이템 및 능력 +5% / 전설급 능력 +1%"],
  ["룬테라 시작 골드", "시작 골드 +50"],
  ["룬테라 경험치", "경험치 +100%"],
] as const;
