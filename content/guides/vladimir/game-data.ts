import footage from "@/content/sources/bilibili/vladimir.json";
import { constellation } from "../stars";
import { bonusEffect } from "../edition";
import map from "./constellation.generated";
export const sky = constellation(map, {
  "Celestial Bounty": ["녹서스 챔피언 / 넥서스 체력", "넥서스 체력 +5"],
  "Celestial Fortune": [
    "보상 확률",
    "서사급 아이템 및 능력 +5% / 전설급 능력 +1%",
  ],
  "Celestial Insight": ["녹서스 챔피언 / 경험치", "경험치 +100%"],
  "Celestial Legends": ["지원 카드", "추가 아이템 +1"],
  "Star of Blessings": [
    "시작 덱 강화",
    "피에는 피 / 예언자의 렌즈\n향락의 연회 / 마나 물약",
  ],
  "Star of Bounty": ["시작 보너스 / 넥서스 체력", "넥서스 체력 +10 / 부활 +1"],
  "Star of Discovery": ["모험 중 얻은 추종자", bonusEffect("I0042")],
  "Star of Legends": ["지원 챔피언", bonusEffect("I0074")],
  "Star of Wonder": [
    "시작 덱 강화",
    "진홍회 신봉자 / 핏빛 장막\n강철 군단병 / 사악한 수확",
  ],
}, footage);
