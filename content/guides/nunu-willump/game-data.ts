import footage from "@/content/sources/bilibili/nunu-willump.json";
import { constellation } from "../stars";
import { bonusEffect } from "../edition";
import map from "./constellation.generated";
export const sky = constellation(map, {
  "Celestial Bounty": ["프렐요드 챔피언 / 시작 골드", "시작 골드 +100"],
  "Celestial Fortune": [
    "보상 확률",
    "서사급 아이템 및 능력 +5% / 전설급 능력 +1%",
  ],
  "Celestial Insight": ["프렐요드 챔피언 / 경험치", "경험치 +100%"],
  "Celestial Legends": ["지원 카드", "추가 아이템 +1"],
  "Star of Blessings": ["눈보라", bonusEffect("I0065")],
  "Star of Bounty": [
    "시작 보너스 / 넥서스 체력",
    "넥서스 체력 +10 / 다시 받기 +1",
  ],
  "Star of Discovery": ["모험 중 얻은 주문", bonusEffect("I0000")],
  "Star of Legends": ["지원 챔피언", bonusEffect("R0089")],
  "Star of Wonder": ["눈덩이 팡팡팡", bonusEffect("I0088")],
}, footage);
