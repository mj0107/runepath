import { constellation } from "../stars";
import { bonusEffect } from "../edition";
import map from "./constellation.generated";
export const sky = constellation(map, {
  "Star of Bounty": [
    "시작 보너스 / 넥서스 체력",
    "넥서스 체력 +10 / 시작 골드 +100",
  ],
  "Star of Legends": ["지원 챔피언", bonusEffect("I0067")],
  "Star of Blessings": ["빛의 세례", bonusEffect("I0085")],
  "Star of Discovery": [
    "모험 중 얻은 비용 2 이상 주문",
    "비용별 마나 물약 / 여신의 눈물 / 조화의 성배 중 하나",
  ],
  "Star of Wonder": ["태양 올가미", bonusEffect("I0088")],
  "Celestial Legends": ["지원 카드", "추가 아이템 +1"],
  "Celestial Fortune": [
    "보상 확률",
    "서사급 아이템 및 능력 +5% / 전설급 능력 +1%",
  ],
  "Celestial Bounty": [
    "녹서스 / 필트오버 & 자운 챔피언 / 다시 받기",
    "다시 받기 +1",
  ],
  "Celestial Insight": ["내 지역 챔피언 / 경험치", "경험치 +75%"],
});
