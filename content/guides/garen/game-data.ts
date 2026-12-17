import { referenceMap } from "./reference-map";
import { constellation } from "../stars";
import { bonusEffect } from "../edition";
import map from "./constellation.generated";
export const sky = constellation(
  map,
  {
    "Celestial Bounty": ["데마시아 챔피언 / 재생", "재생 +4"],
    "Celestial Fortune": [
      "보상 확률",
      "서사급 아이템 및 능력 +5% / 전설급 능력 +1%",
    ],
    "Celestial Insight": ["데마시아 챔피언 / 경험치", "경험치 +100%"],
    "Celestial Legends": ["지원 카드", "추가 아이템 +1"],
    "Star of Blessings": [
      "시작 덱 강화",
      "로렌트가 수련생 / 무한의 대검\n추모 / 조화의 성배",
    ],
    "Star of Bounty": [
      "시작 보너스 / 넥서스 체력",
      "넥서스 체력 +10 / 재생 +4",
    ],
    "Star of Discovery": [
      "모험 중 얻은 추종자",
      "비용 3 이상 비정예 / 정예의 문장\n정예 / 탐식의 망치",
    ],
    "Star of Legends": ["지원 챔피언", bonusEffect("I0218")],
    "Star of Wonder": ["날카로운 시야", bonusEffect("I0195")],
  },
  referenceMap,
);
