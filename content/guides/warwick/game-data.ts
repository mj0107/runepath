import { constellation } from "../stars";
import { bonusEffect } from "../edition";
import map from "./constellation.generated";
export const sky = constellation(map, {
  "Star of Bounty": ["시작 보너스 / 재생", "재생 +8"],
  "Star of Legends": ["지원 챔피언", bonusEffect("R0016")],
  "Star of Blessings": ["피의 사냥", bonusEffect("I0055")],
  "Star of Discovery": ["모험 중 얻은 주문", bonusEffect("I0116")],
  "Star of Wonder": ["신랄한 리프", bonusEffect("I0051")],
  "Celestial Legends": ["지원 카드", "추가 아이템 +1"],
  "Celestial Fortune": [
    "보상 확률",
    "서사급 아이템 및 능력 +5% / 전설급 능력 +1%",
  ],
  "Celestial Bounty": ["필트오버 & 자운 챔피언 / 재생", "재생 +4"],
  "Celestial Insight": ["필트오버 & 자운 챔피언 / 경험치", "경험치 +100%"],
});
