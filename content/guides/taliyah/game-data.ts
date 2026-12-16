import { constellation } from "../stars";
import { bonusEffect } from "../edition";
import map from "./constellation.generated";
export const sky = constellation(map, {
  "Star of Bounty": [
    "시작 보너스 / 넥서스 체력",
    "넥서스 체력 +10 / 다시 받기 +1",
  ],
  "Star of Legends": [
    "지원 챔피언",
    "비용별 징 박힌 가죽 / 탐식의 망치 / 거인의 도끼 중 하나",
  ],
  "Star of Blessings": ["성난 바위곰", bonusEffect("I0040")],
  "Star of Discovery": ["모험 중 얻은 명소", bonusEffect("I0055")],
  "Star of Wonder": ["기이한 돌", bonusEffect("I0051")],
  "Celestial Legends": ["지원 카드", "추가 아이템 +1"],
  "Celestial Fortune": [
    "보상 확률",
    "서사급 아이템 및 능력 +5% / 전설급 능력 +1%",
  ],
  "Celestial Bounty": ["슈리마 챔피언 / 다시 받기", "다시 받기 +1"],
  "Celestial Insight": ["슈리마 챔피언 / 경험치", "경험치 +100%"],
});
