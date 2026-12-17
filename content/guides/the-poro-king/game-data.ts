import footage from "@/content/sources/bilibili/the-poro-king.json";
import { constellation } from "../stars";
import { bonusEffect } from "../edition";
import map from "./constellation.generated";
export const sky = constellation(map, {
  "Celestial Bounty": ["룬테라 챔피언 / 시작 골드", "시작 골드 +50"],
  "Celestial Fortune": [
    "보상 확률",
    "서사급 아이템 및 능력 +5% / 전설급 능력 +1%",
  ],
  "Celestial Insight": ["룬테라 챔피언 / 경험치", "경험치 +100%"],
  "Celestial Legends": ["지원 카드", "추가 아이템 +1"],
  "Star of Blessings": ["Poro Nip", bonusEffect("I0084")],
  "Star of Bounty": [
    "시작 보너스 / 넥서스 체력",
    "넥서스 체력 +10 / 다시 받기 +1",
  ],
  "Star of Discovery": ["모험 중 얻은 비용 3 이상 주문", bonusEffect("I0066")],
  "Star of Legends": ["지원 챔피언", bonusEffect("I0203")],
  "Star of Wonder": ["매우 부드러운 포로", bonusEffect("I0154")],
}, footage);
