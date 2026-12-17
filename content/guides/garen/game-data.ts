import { referenceMap } from "./reference-map";
import { constellation } from "../stars";
import { bonusEffect } from "../edition";
import map from "./constellation.generated";
export const sky = constellation(
  map,
  {
    "Celestial Bounty": ["천상의 현상금", "데마시아 챔피언 / 재생 +4"],
    "Celestial Fortune": [
      "천상의 행운",
      "보상 확률 / 서사급 아이템 및 능력 +5% / 전설급 능력 +1%",
    ],
    "Celestial Insight": ["천상의 통찰력", "데마시아 챔피언 / 경험치 +100%"],
    "Celestial Legends": ["천상의 전설", "지원 카드 / 추가 아이템 +1"],
    "Star of Blessings": [
      "축복의 별",
      "시작 덱 강화\n로렌트가 수련생 / 무한의 대검\n추모 / 조화의 성배",
    ],
    "Star of Bounty": [
      "현상금의 별",
      "시작 보너스 / 넥서스 체력 +10 / 재생 +4",
    ],
    "Star of Discovery": [
      "발견의 별",
      "모험 중 얻은 추종자\n비용 3 이상 비정예 / 정예의 문장\n정예 / 탐식의 망치",
    ],
    "Star of Legends": ["전설들의 별", "지원 챔피언 / " + bonusEffect("I0218")],
    "Star of Wonder": ["경탄의 별", "날카로운 시야 / " + bonusEffect("I0195")],
  },
  referenceMap,
);
