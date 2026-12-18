import { constellation } from "../stars";
import { bonusEffect } from "../edition";
import map from "./constellation.generated";
import { referenceMap } from "./reference-map";
export const sky = constellation(map, {
  "Celestial Bounty": ["그림자 군도 챔피언 / 체력 회복", "체력 회복 +4"],
  "Celestial Fortune": [
    "보상 확률",
    "서사급 아이템 및 능력 +5% / 전설급 능력 +1%",
  ],
  "Celestial Insight": ["그림자 군도 챔피언 / 경험치", "경험치 +100%"],
  "Celestial Legends": ["지원 카드", "추가 아이템 +1"],
  "Star of Blessings": ["붕괴", bonusEffect("I0186")],
  "Star of Bounty": ["시작 보너스 / 체력 회복", "체력 회복 +8"],
  "Star of Discovery": [
    "모험 중 얻은 그림자 군도 추종자",
    bonusEffect("I0074"),
  ],
  "Star of Legends": ["지원 챔피언", bonusEffect("I0012")],
  "Star of Wonder": ["유령 기수", bonusEffect("I0146")],
}, referenceMap);
