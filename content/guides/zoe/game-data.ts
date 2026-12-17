import footage from "@/content/sources/bilibili/zoe.json";
import { constellation } from "../stars";
import { bonusEffect } from "../edition";
import map from "./constellation.generated";
export const sky = constellation(map, {
  "Celestial Bounty": ["타곤 챔피언 / 다시 받기", "다시 받기 +1"],
  "Celestial Fortune": [
    "보상 확률",
    "서사급 아이템 및 능력 +5% / 전설급 능력 +1%",
  ],
  "Celestial Insight": ["타곤 챔피언 / 경험치", "경험치 +100%"],
  "Celestial Legends": ["지원 카드", "추가 아이템 +1"],
  "Star of Blessings": ["유성우 / 카드", bonusEffect("I0090")],
  "Star of Bounty": ["시작 보너스 / 다시 받기", "다시 받기 +1 / 재생 +4"],
  "Star of Discovery": ["모험 중 얻은 비용 3 이상 주문", bonusEffect("I0059")],
  "Star of Legends": ["지원 챔피언", bonusEffect("R0058")],
  "Star of Wonder": ["완전 멋진 별자리 / 카드", bonusEffect("I0055")],
}, footage);
