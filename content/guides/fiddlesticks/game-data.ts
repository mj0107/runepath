import { itemBonus, constellation } from "../stars";
import { relics } from "@/content/glossary/relics";
import map from "./constellation.generated";
export const sky = constellation(map, {
  "Star of Bounty": ["다시 받기와 골드", "다시 받기 +1 / 시작 골드 +100"],
  "Star of Legends": itemBonus("지원 챔피언", "I0151"),
  "Star of Blessings": itemBonus("불길한 추적자", "I0151"),
  "Star of Discovery": [
    "모험 중 얻은 추종자",
    relics.R0096.name + "\n" + relics.R0096.effect,
  ],
  "Star of Wonder": itemBonus("잊혀진 두려움", "I0123"),
  "Celestial Legends": ["지원 카드", "추가 아이템 +1"],
  "Celestial Fortune": [
    "보상 확률",
    "서사급 아이템 및 능력 +5% / 전설급 능력 +1%",
  ],
  "Celestial Bounty": ["룬테라 챔피언 / 시작 골드", "시작 골드 +50"],
  "Celestial Insight": ["룬테라 챔피언 / 경험치", "경험치 +100%"],
});
