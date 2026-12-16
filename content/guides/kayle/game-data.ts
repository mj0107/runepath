import { constellation } from "../stars";
import { bonusEffect } from "../edition";
import map from "./constellation.generated";
export const sky = constellation(map, {
  "Star of Bounty": [
    "시작 보너스 / 다시 받기",
    "다시 받기 +1 / 시작 골드 +100",
  ],
  "Star of Legends": [
    "지원 챔피언",
    "비용별 징 박힌 가죽 / 탐식의 망치 / 거인의 도끼 중 하나",
  ],
  "Star of Blessings": ["보석", bonusEffect("I0086")],
  "Star of Discovery": ["모험 중 얻은 비용 3 이상 주문", bonusEffect("I0084")],
  "Star of Wonder": ["타곤의 축복", bonusEffect("I0055")],
  "Celestial Legends": ["지원 카드", "추가 아이템 +1"],
  "Celestial Fortune": [
    "보상 확률",
    "서사급 아이템 및 능력 +5% / 전설급 능력 +1%",
  ],
  "Celestial Bounty": ["타곤 챔피언 / 다시 받기", "다시 받기 +1"],
  "Celestial Insight": ["타곤 챔피언 / 경험치", "경험치 +100%"],
});
