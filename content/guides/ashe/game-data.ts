import { constellation } from "../stars";
import { bonusEffect } from "../edition";
import map from "./constellation.generated";
export const sky = constellation(map, {
  "Star of Bounty": [
    "시작 보너스 / 다시 받기",
    "다시 받기 +1 / 시작 골드 +100",
  ],
  "Star of Legends": ["지원 챔피언", bonusEffect("R0040")],
  "Star of Blessings": ["성난 설인", bonusEffect("I0078", "I0039")],
  "Star of Discovery": ["모험 중 얻은 프렐요드 추종자", bonusEffect("I0038")],
  "Star of Wonder": ["급속 냉각", bonusEffect("I0055")],
  "Celestial Legends": ["지원 카드", "추가 아이템 +1"],
  "Celestial Fortune": [
    "보상 확률",
    "서사급 아이템 및 능력 +5% / 전설급 능력 +1%",
  ],
  "Celestial Bounty": ["프렐요드 챔피언 / 다시 받기", "다시 받기 +1"],
  "Celestial Insight": ["프렐요드 챔피언 / 경험치", "경험치 +100%"],
});
