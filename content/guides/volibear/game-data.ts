import { constellation } from "../stars";
import { bonusEffect } from "../edition";
import map from "./constellation.generated";
export const sky = constellation(map, {
  "Star of Bounty": ["시작 보너스 / 넥서스 체력", "넥서스 체력 +10 / 재생 +4"],
  "Star of Legends": [
    "지원 챔피언",
    "비용별 징 박힌 가죽 / 탐식의 망치 / 거인의 도끼 중 하나",
  ],
  "Star of Blessings": ["발히르의 예언자", bonusEffect("I0012")],
  "Star of Discovery": [
    "모험 중 얻은 비용 6 이상 추종자",
    bonusEffect("I0046", "I0076"),
  ],
  "Star of Wonder": ["속하지 않은 자 타카즈", bonusEffect("I0046")],
  "Celestial Legends": ["지원 카드", "추가 아이템 +1"],
  "Celestial Fortune": [
    "보상 확률",
    "서사급 아이템 및 능력 +5% / 전설급 능력 +1%",
  ],
  "Celestial Bounty": ["프렐요드 챔피언 / 넥서스 체력", "넥서스 체력 +10"],
  "Celestial Fortune #2": ["프렐요드 보상 확률", "서사급 능력 +5%"],
});
