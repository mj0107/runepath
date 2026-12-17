import footage from "@/content/sources/bilibili/illaoi.json";
import { constellation } from "../stars";
import { bonusEffect } from "../edition";
import map from "./constellation.generated";
export const sky = constellation(map, {
  "Celestial Bounty": ["빌지워터 챔피언 / 재생", "재생 +4"],
  "Celestial Fortune": [
    "보상 확률",
    "서사급 아이템 및 능력 +5% / 전설급 능력 +1%",
  ],
  "Celestial Insight": ["빌지워터 챔피언 / 경험치", "경험치 +100%"],
  "Celestial Legends": ["지원 카드", "추가 아이템 +1"],
  "Star of Blessings": ["촉수", bonusEffect("I0007")],
  "Star of Bounty": ["시작 보너스 / 다시 받기", "다시 받기 +1 / 재생 +4"],
  "Star of Discovery": [
    "부흐루 파수꾼 / 모험 중 얻은 비용 4 이상 추종자",
    bonusEffect("I0214"),
  ],
  "Star of Legends": ["지원 챔피언", bonusEffect("I0214")],
  "Star of Wonder": ["촉수 강타", bonusEffect("I0018")],
}, footage);
