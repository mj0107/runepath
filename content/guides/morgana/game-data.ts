import { constellation } from "../stars";
import { bonusEffect } from "../edition";
import map from "./constellation.generated";
export const sky = constellation(map, {
  "Star of Bounty": [
    "시작 보너스 / 넥서스 체력",
    "넥서스 체력 +10 / 시작 골드 +100",
  ],
  "Star of Legends": ["지원 챔피언", bonusEffect("I0067")],
  "Star of Blessings": ["승천한 성위 미히라", bonusEffect("I0081")],
  "Star of Discovery": ["모험 중 얻은 주문", bonusEffect("I0085")],
  "Star of Wonder": ["놀란 쿵쿵이", bonusEffect("I0072")],
  "Celestial Legends": ["지원 카드", "추가 아이템 +1"],
  "Celestial Fortune": [
    "보상 확률",
    "서사급 아이템 및 능력 +5% / 전설급 능력 +1%",
  ],
  "Celestial Bounty": [
    "타곤 / 데마시아 챔피언 / 넥서스 체력",
    "넥서스 체력 +5",
  ],
  "Celestial Insight": ["내 지역 챔피언 / 경험치", "경험치 +75%"],
});
