import { constellation } from "../stars";
import { bonusEffect } from "../edition";
import map from "./constellation.generated";
export const sky = constellation(map, {
  "Star of Bounty": ["시작 보너스 / 재생", "재생 +8"],
  "Star of Legends": [
    "지원 챔피언",
    "비용별 징 박힌 가죽 / 탐식의 망치 / 거인의 도끼 중 하나",
  ],
  "Star of Blessings": ["강철의 영약", bonusEffect("I0051")],
  "Star of Discovery": [
    "모험 중 얻은 비용 4 이상 추종자",
    bonusEffect("I0075"),
  ],
  "Star of Wonder": ["아바로사 대장간 경비", bonusEffect("I0012")],
  "Celestial Legends": ["지원 카드", "추가 아이템 +1"],
  "Celestial Fortune": [
    "보상 확률",
    "서사급 아이템 및 능력 +5% / 전설급 능력 +1%",
  ],
  "Celestial Bounty": ["프렐요드 챔피언 / 재생", "재생 +4"],
  "Celestial Insight": ["프렐요드 챔피언 / 경험치", "경험치 +100%"],
});
