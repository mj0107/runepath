import { constellation } from "../stars";
import { bonusEffect } from "../edition";
import map from "./constellation.generated";
export const sky = constellation(map, {
  "Star of Bounty": ["비용 3 이상 추종자", bonusEffect("I0112")],
  "Star of Legends": ["지원 챔피언", bonusEffect("I0112")],
  "Star of Blessings": ["마공소멸기", bonusEffect("I0090")],
  "Star of Discovery": [
    "시작 보너스 / 다시 받기",
    "다시 받기 +1 / 시작 골드 +100",
  ],
  "Star of Wonder": ["패류학자", bonusEffect("I0112")],
  "Celestial Legends": ["지원 카드", "추가 아이템 +1"],
  "Celestial Fortune": [
    "보상 확률",
    "서사급 아이템 및 능력 +5% / 전설급 능력 +1%",
  ],
  "Celestial Bounty": [
    "밴들 시티 / 필트오버 & 자운 챔피언 / 시작 골드",
    "시작 골드 +25",
  ],
  "Celestial Insight": ["내 지역 챔피언 / 경험치", "경험치 +75%"],
});
