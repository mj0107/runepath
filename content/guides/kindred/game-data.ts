import footage from "@/content/sources/bilibili/kindred.json";
import { constellation } from "../stars";
import { bonusEffect } from "../edition";
import map from "./constellation.generated";
export const sky = constellation(map, {
  "Celestial Bounty": ["그림자 군도 챔피언 / 시야", "시야 +2 / 부활 +1"],
  "Celestial Fortune": [
    "보상 확률",
    "서사급 아이템 및 능력 +5% / 전설급 능력 +1%",
  ],
  "Celestial Insight": ["그림자 군도 챔피언 / 경험치", "경험치 +100%"],
  "Celestial Legends": ["지원 카드", "추가 아이템 +1"],
  "Star of Blessings": ["가면의 어머니", bonusEffect("I0014")],
  "Star of Bounty": ["시작 보너스 / 시야", "시야 +4 / 부활 +1"],
  "Star of Discovery": [
    "칠흑의 창 / 모험 중 얻은 피해를 주는 주문",
    bonusEffect("I0183"),
  ],
  "Star of Legends": ["지원 챔피언", bonusEffect("I0123")],
  "Star of Wonder": ["영혼의 여정", bonusEffect("I0222")],
}, footage);
