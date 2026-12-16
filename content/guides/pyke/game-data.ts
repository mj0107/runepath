import { constellation } from "../stars";
import { bonusEffect } from "../edition";
import map from "./constellation.generated";
export const sky = constellation(map, {
  "Star of Bounty": ["시작 보너스 / 시작 골드", "시작 골드 +200"],
  "Star of Legends": ["지원 챔피언", bonusEffect("I0035")],
  "Star of Blessings": ["지하의 거대괴수 제르자레스", bonusEffect("I0069")],
  "Star of Discovery": [
    "모험 중 얻은 비용 4 이상 추종자",
    bonusEffect("I0035"),
  ],
  "Star of Wonder": ["칼날턱 무리", bonusEffect("I0008")],
  "Celestial Legends": ["지원 카드", "추가 아이템 +1"],
  "Celestial Fortune": [
    "보상 확률",
    "서사급 아이템 및 능력 +5% / 전설급 능력 +1%",
  ],
  "Celestial Bounty": ["빌지워터 챔피언 / 다시 받기", "다시 받기 +1"],
  "Celestial Insight": ["빌지워터 챔피언 / 경험치", "경험치 +100%"],
});
