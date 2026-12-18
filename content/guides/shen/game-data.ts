import { constellation } from "../stars";
import { bonusEffect } from "../edition";
import map from "./constellation.generated";
import { referenceMap } from "./reference-map";
export const sky = constellation(map, {
  "Celestial Bounty": ["아이오니아 챔피언 / 시작 보너스", "예지력 +2 / 넥서스 체력 +10"],
  "Celestial Fortune": [
    "보상 확률",
    "서사급 아이템 및 능력 +5% / 전설급 능력 +1%",
  ],
  "Celestial Insight": ["아이오니아 챔피언 / 경험치", "경험치 +100%"],
  "Celestial Legends": ["지원 카드", "추가 아이템 +1"],
  "Star of Blessings": ["시작 덱 강화", "기 수호자 / 마나 물약\n정신적 지원 / 자유로운 영혼"],
  "Star of Bounty": ["시작 보너스", "예지력 +4 / 넥서스 체력 +20"],
  "Star of Discovery": ["모험 중 얻은 추종자", "타곤산의 보호 / 그림자 기술 / 유대의 방패 중 하나"],
  "Star of Legends": ["지원 챔피언", bonusEffect("R0159")],
  "Star of Wonder": ["모험 중 얻은 비용 4 이상 주문", bonusEffect("I0174")],
}, referenceMap);
