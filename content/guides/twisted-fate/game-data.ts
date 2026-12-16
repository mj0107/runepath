import { constellation } from "../stars";
import { bonusEffect } from "../edition";
import map from "./constellation.generated";
export const sky = constellation(map, {
  "Star of Bounty": ["시작 보너스 / 넥서스 체력", "넥서스 체력 +20 / 시야 +4"],
  "Star of Legends": ["지원 챔피언", bonusEffect("I0111")],
  "Star of Blessings": ["슬롯 로봇", bonusEffect("I0112")],
  "Star of Discovery": ["모험 중 얻은 비용 6 이상 카드", bonusEffect("I0118")],
  "Star of Wonder": ["몰락한 렉스", bonusEffect("R0017")],
  "Celestial Legends": ["지원 카드", "추가 아이템 +1"],
  "Celestial Fortune": [
    "보상 확률",
    "서사급 아이템 및 능력 +5% / 전설급 능력 +1%",
  ],
  "Celestial Bounty": ["빌지워터 챔피언 / 시작 골드", "시작 골드 +50"],
  "Celestial Insight": ["빌지워터 챔피언 / 경험치", "경험치 +100%"],
});
