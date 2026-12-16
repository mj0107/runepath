import { constellation } from "../stars";
import { bonusEffect } from "../edition";
import map from "./constellation.generated";
export const sky = constellation(map, {
  "Star of Bounty": ["시작 보너스 / 재생", "재생 +8"],
  "Star of Legends": ["지원 챔피언", bonusEffect("I0068")],
  "Star of Blessings": ["세계의 종결자", bonusEffect("I0056", "I0056")],
  "Star of Discovery": ["모험 중 얻은 장비", bonusEffect("I0040")],
  "Star of Wonder": ["다르킨 추종자", "아이템 1개"],
  "Celestial Legends": ["지원 카드", "추가 아이템 +1"],
  "Celestial Fortune": [
    "보상 확률",
    "서사급 아이템 및 능력 +5% / 전설급 능력 +1%",
  ],
  "Celestial Bounty": ["룬테라 챔피언 / 재생", "재생 +4"],
  "Celestial Insight": ["룬테라 챔피언 / 경험치", "경험치 +100%"],
});
