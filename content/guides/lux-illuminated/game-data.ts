import { constellation } from "../stars";
import { bonusEffect } from "../edition";
import map from "./constellation.generated";
export const sky = constellation(map, {
  "Star of Bounty": ["시작 보너스 / 시작 골드", "시작 골드 +200"],
  "Star of Legends": ["지원 챔피언", bonusEffect("R0096")],
  "Star of Blessings": ["프리즘 보호막", bonusEffect("I0055")],
  "Star of Discovery": [
    "모험 중 얻은 비용 2 이하 추종자",
    bonusEffect("I0144"),
  ],
  "Star of Wonder": ["녹아내릴 듯한 미소", bonusEffect("I0108")],
  "Celestial Legends": ["지원 카드", "추가 아이템 +1"],
  "Celestial Fortune": [
    "보상 확률",
    "서사급 아이템 및 능력 +5% / 전설급 능력 +1%",
  ],
  "Celestial Bounty": ["데마시아 챔피언 / 재생", "재생 +4"],
  "Celestial Insight": ["데마시아 챔피언 / 경험치", "경험치 +100%"],
});
