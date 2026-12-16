import { constellation } from "../stars";
import { bonusEffect } from "../edition";
import map from "./constellation.generated";
export const sky = constellation(map, {
  "Star of Bounty": ["시작 보너스 / 다시 받기", "다시 받기 +1 / 재생 +4"],
  "Star of Legends": ["지원 챔피언", bonusEffect("I0112")],
  "Star of Blessings": ["제작소장", bonusEffect("I0147")],
  "Star of Discovery": ["모험 중 얻은 추종자", bonusEffect("I0112")],
  "Star of Bounty #2": ["마공학 핵 업그레이드", bonusEffect("I0085")],
  "Celestial Legends": ["지원 카드", "추가 아이템 +1"],
  "Celestial Fortune": [
    "보상 확률",
    "서사급 아이템 및 능력 +5% / 전설급 능력 +1%",
  ],
  "Celestial Bounty": ["필트오버 & 자운 챔피언 / 재생", "재생 +4"],
  "Celestial Insight": ["필트오버 & 자운 챔피언 / 경험치", "경험치 +100%"],
});
