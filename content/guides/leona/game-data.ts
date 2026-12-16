import { constellation } from "../stars";
import { bonusEffect } from "../edition";
import map from "./constellation.generated";
export const sky = constellation(map, {
  "Star of Bounty": [
    "시작 보너스 / 넥서스 체력",
    "넥서스 체력 +10 / 다시 받기 +1",
  ],
  "Star of Legends": ["지원 챔피언", bonusEffect("I0176")],
  "Star of Blessings": ["이울라", bonusEffect("I0008")],
  "Star of Discovery": ["모험 중 얻은 추종자", bonusEffect("I0176")],
  "Star of Wonder": ["천공의 검", bonusEffect("I0084")],
  "Celestial Legends": ["지원 카드", "추가 아이템 +1"],
  "Celestial Fortune": [
    "보상 확률",
    "서사급 아이템 및 능력 +5% / 전설급 능력 +1%",
  ],
  "Celestial Bounty": ["타곤 챔피언 / 다시 받기", "다시 받기 +1"],
  "Celestial Insight": ["타곤 챔피언 / 경험치", "경험치 +100%"],
});
