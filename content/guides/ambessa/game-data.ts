import { constellation } from "../stars";
import { bonusEffect } from "../edition";
import map from "./constellation.generated";
export const sky = constellation(map, {
  "Star of Bounty": [
    "시작 보너스 / 넥서스 체력",
    "넥서스 체력 +10 / 시작 골드 +100",
  ],
  "Star of Legends": ["지원 챔피언", bonusEffect("I0050")],
  "Star of Blessings": ["괴력팔 케이토", bonusEffect("I0012")],
  "Star of Discovery": ["모험 중 얻은 추종자", bonusEffect("I0039")],
  "Star of Wonder": ["징병", bonusEffect("I0055")],
  "Celestial Legends": ["지원 카드", "추가 아이템 +1"],
  "Celestial Fortune": [
    "보상 확률",
    "서사급 아이템 및 능력 +5% / 전설급 능력 +1%",
  ],
  "Celestial Bounty": ["녹서스 챔피언 / 넥서스 체력", "넥서스 체력 +5"],
  "Celestial Insight": ["녹서스 챔피언 / 경험치", "경험치 +100%"],
});
