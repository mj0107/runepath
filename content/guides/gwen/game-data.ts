import { constellation } from "../stars";
import { bonusEffect } from "../edition";
import map from "./constellation.generated";
export const sky = constellation(map, {
  "Star of Bounty": [
    "시작 보너스 / 넥서스 체력",
    "넥서스 체력 +10 / 시작 골드 +100",
  ],
  "Star of Legends": ["지원 챔피언", bonusEffect("I0130")],
  "Star of Blessings": ["묘목 던지기", bonusEffect("I0086")],
  "Star of Discovery": ["모험 중 얻은 추종자", bonusEffect("I0146")],
  "Star of Wonder": ["유령 악단", bonusEffect("I0007")],
  "Celestial Legends": ["지원 카드", "추가 아이템 +1"],
  "Celestial Fortune": [
    "보상 확률",
    "서사급 아이템 및 능력 +5% / 전설급 능력 +1%",
  ],
  "Celestial Bounty": ["그림자 군도 챔피언 / 시작 골드", "시작 골드 +50"],
  "Celestial Insight": ["그림자 군도 챔피언 / 경험치", "경험치 +100%"],
});
