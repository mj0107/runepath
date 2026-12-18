import { constellation } from "../stars";
import { bonusEffect } from "../edition";
import map from "./constellation.generated";
export const sky = constellation(map, {
  "Star of Bounty": [
    "시작 보너스 / 다시 받기",
    "다시 받기 +1 / 시작 골드 +100",
  ],
  "Star of Legends": ["지원 챔피언", bonusEffect("I0067")],
  // Data Dragon 7_12_0에 99PZ130 카드가 없어 공식 유물(R0036) 기준 한국어 명칭을 사용한다.
  "Star of Blessings": ["빵야빵야", bonusEffect("I0091")],
  "Star of Discovery": ["모험 중 얻은 피해를 주는 주문", bonusEffect("I0091")],
  "Star of Bounty #2": ["시작 보너스 / 시작 골드", "시작 골드 +200"],
  "Celestial Legends": ["지원 카드", "추가 아이템 +1"],
  "Celestial Fortune": [
    "보상 확률",
    "서사급 아이템 및 능력 +5% / 전설급 능력 +1%",
  ],
  "Celestial Bounty": ["필트오버 & 자운 챔피언 / 시작 골드", "시작 골드 +50"],
  "Celestial Insight": ["필트오버 & 자운 챔피언 / 경험치", "경험치 +100%"],
});
