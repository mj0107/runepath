import footage from "@/content/sources/bilibili/lissandra.json";
import { constellation } from "../stars";
import { bonusEffect } from "../edition";
import map from "./constellation.generated";
export const sky = constellation(map, {
  "Celestial Bounty": ["프렐요드 챔피언 / 시야", "시야 +2 / 재생 +2"],
  "Celestial Fortune": [
    "보상 확률",
    "서사급 아이템 및 능력 +5% / 전설급 능력 +1%",
  ],
  "Celestial Insight": ["프렐요드 챔피언 / 경험치", "경험치 +100%"],
  "Celestial Legends": ["지원 카드", "추가 아이템 +1"],
  "Star of Blessings": ["서리방패 노예", bonusEffect("I0158")],
  "Star of Bounty": ["시작 보너스 / 시야", "시야 +4 / 재생 +8"],
  "Star of Discovery": ["모험 중 얻은 초읽기 명소", bonusEffect("I0225")],
  "Star of Legends": ["지원 챔피언", "서리 갑옷 / 광전사의 죔쇠 중 하나"],
  "Star of Wonder": ["산산조각", bonusEffect("I0018")],
}, footage);
