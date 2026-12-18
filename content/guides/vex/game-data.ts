import { constellation } from "../stars";
import { bonusEffect } from "../edition";
import map from "./constellation.generated";
export const sky = constellation(map, {
  "Star of Bounty": ["시작 보너스 / 넥서스 체력", "넥서스 체력 +10 / 재생 +4"],
  "Star of Legends": ["지원 챔피언", bonusEffect("R0095")],
  "Star of Blessings": [
    "시작 덱 강화",
    "파이 던지기 / 강화 인장 I\n위험한 페이스트리 / 강화 인장 III",
  ],
  "Star of Discovery": ["모험 중 얻은 피해를 주는 주문", bonusEffect("I0090")],
  "Star of Wonder": ["가족 상봉", bonusEffect("I0138")],
  "Celestial Legends": ["지원 카드", "추가 아이템 +1"],
  "Celestial Fortune": [
    "보상 확률",
    "서사급 아이템 및 능력 +5% / 전설급 능력 +1%",
  ],
  "Celestial Bounty": [
    "밴들 시티 / 그림자 군도 챔피언 / 넥서스 체력",
    "넥서스 체력 +5",
  ],
  "Celestial Insight": ["내 지역 챔피언 / 경험치", "경험치 +75%"],
});
