import { constellation, itemBonus } from "../stars";
import map from "./constellation.generated";
export const sky = constellation(map, {
  "Star of Bounty": ["넥서스와 골드", "넥서스 체력 +10 / 시작 골드 +100"],
  "Star of Legends": itemBonus("지원 챔피언", "I0067"),
  "Star of Blessings": itemBonus("성난 화염불꽃", "I0079"),
  "Star of Discovery": itemBonus("모험 중 얻은 주문", "I0116"),
  "Star of Wonder": itemBonus("발끝 회전", "I0063"),
  "Celestial Legends": ["지원 카드", "추가 아이템 +1"],
  "Celestial Fortune": [
    "보상 확률",
    "서사급 아이템 및 능력 +5% / 전설급 능력 +1%",
  ],
  "Celestial Bounty": ["녹서스 챔피언 / 시작 골드", "시작 골드 +50"],
  "Celestial Insight": ["녹서스 챔피언 / 경험치", "경험치 +100%"],
});
