import { constellation } from "../stars";
import { bonusEffect } from "../edition";
import map from "./constellation.generated";
export const sky = constellation(map, {
  "Star of Bounty": ["시작 보너스 / 넥서스 체력", "넥서스 체력 +20"],
  "Star of Legends": ["지원 챔피언", bonusEffect("R0054")],
  "Star of Blessings": ["잡았다!", bonusEffect("I0091")],
  "Star of Discovery": [
    "모험 중 얻은 비용 4 이상 추종자",
    bonusEffect("I0075"),
  ],
  "Star of Wonder": ["버섯 무리", bonusEffect("I0055")],
  "Celestial Legends": ["지원 카드", "추가 아이템 +1"],
  "Celestial Fortune": [
    "보상 확률",
    "서사급 아이템 및 능력 +5% / 전설급 능력 +1%",
  ],
  "Celestial Bounty": [
    "필트오버 & 자운 챔피언 / 넥서스 체력",
    "넥서스 체력 +5",
  ],
  "Celestial Insight": ["필트오버 & 자운 챔피언 / 경험치", "경험치 +100%"],
});
