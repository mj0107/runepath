import footage from "@/content/sources/bilibili/soraka.json";
import { constellation } from "../stars";
import { bonusEffect } from "../edition";
import map from "./constellation.generated";
export const sky = constellation(map, {
  "Celestial Bounty": ["타곤 챔피언 / 재생", "재생 +4"],
  "Celestial Fortune": [
    "보상 확률",
    "서사급 아이템 및 능력 +5% / 전설급 능력 +1%",
  ],
  "Celestial Insight": ["타곤 챔피언 / 경험치", "경험치 +100%"],
  "Celestial Legends": ["지원 카드", "추가 아이템 +1"],
  "Star of Blessings": ["보석 / 카드", bonusEffect("I0108")],
  "Star of Bounty": ["시작 보너스 / 넥서스 체력", "넥서스 체력 +10 / 재생 +4"],
  "Star of Discovery": ["모험 중 얻은 추종자", bonusEffect("I0046")],
  "Star of Legends": ["지원 챔피언", bonusEffect("R0019")],
  "Star of Wonder": ["별의 확산", bonusEffect("I0000")],
}, footage);
