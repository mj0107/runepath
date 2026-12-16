import { constellation } from "../stars";
import { bonusEffect } from "../edition";
import map from "./constellation.generated";
export const sky = constellation(map, {
  "Star of Bounty": ["시작 보너스 / 넥서스 체력", "넥서스 체력 +10 / 재생 +4"],
  "Star of Legends": ["지원 챔피언", bonusEffect("I0010")],
  "Star of Blessings": ["묵직한 금속", bonusEffect("I0091")],
  "Star of Discovery": [
    "모험 중 얻은 추종자",
    "바다괴물 / 대형 곤봉\n비용 4 이상인 나머지 추종자 / 잠수모",
  ],
  "Star of Wonder": ["역조", bonusEffect("I0060")],
  "Celestial Legends": ["지원 카드", "추가 아이템 +1"],
  "Celestial Fortune": [
    "보상 확률",
    "서사급 아이템 및 능력 +5% / 전설급 능력 +1%",
  ],
  "Celestial Bounty": ["빌지워터 챔피언 / 넥서스 체력", "넥서스 체력 +10"],
  "Celestial Insight": ["빌지워터 챔피언 / 경험치", "경험치 +100%"],
});
