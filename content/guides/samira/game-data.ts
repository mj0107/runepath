import { constellation } from "../stars";
import { bonusEffect } from "../edition";
import map from "./constellation.generated";
export const sky = constellation(map, {
  "Star of Bounty": [
    "시작 보너스 / 넥서스 체력",
    "넥서스 체력 +10 / 다시 받기 +1",
  ],
  "Star of Legends": ["지원 챔피언", bonusEffect("R0015")],
  "Star of Blessings": ["스타일리쉬한 사격", bonusEffect("I0091")],
  "Star of Discovery": ["모험 중 얻은 비용 4 이상 주문", bonusEffect("I0061")],
  "Star of Wonder": ["천부적 재능", bonusEffect("I0000")],
  "Celestial Legends": ["지원 카드", "추가 아이템 +1"],
  "Celestial Fortune": [
    "보상 확률",
    "서사급 아이템 및 능력 +5% / 전설급 능력 +1%",
  ],
  "Celestial Bounty": ["녹서스 챔피언 / 시작 골드", "시작 골드 +50"],
  "Celestial Fortune #2": ["녹서스 보상 확률", "서사급 아이템 +5%"],
});
