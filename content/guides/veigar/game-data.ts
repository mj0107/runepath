import footage from "@/content/sources/bilibili/veigar.json";
import { constellation } from "../stars";
import { bonusEffect } from "../edition";
import map from "./constellation.generated";
export const sky = constellation(map, {
  "Celestial Bounty": ["밴들 시티 챔피언 / 재생", "재생 +4"],
  "Celestial Fortune": [
    "보상 확률",
    "서사급 아이템 및 능력 +5% / 전설급 능력 +1%",
  ],
  "Celestial Insight": ["밴들 시티 챔피언 / 경험치", "경험치 +75%"],
  "Celestial Legends": ["지원 카드", "추가 아이템 +1"],
  "Star of Blessings": ["뒤틀린 촉매제", bonusEffect("I0012")],
  "Star of Bounty": ["시작 보너스 / 다시 받기", "다시 받기 +1 / 재생 +4"],
  "Star of Discovery": ["모험 중 얻은 요들 추종자", bonusEffect("I0205")],
  "Star of Legends": ["지원 챔피언", bonusEffect("I0067")],
  "Star of Wonder": ["위협하는 테너 / 카드", bonusEffect("I0216")],
}, footage);
