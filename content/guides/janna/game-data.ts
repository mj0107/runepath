import { constellation } from "../stars";
import { bonusEffect } from "../edition";
import map from "./constellation.generated";
import { referenceMap } from "./reference-map";
export const sky = constellation(map, {
  "Celestial Bounty": ["필트오버 & 자운 챔피언 / 다시 받기", "다시 받기 +1"],
  "Celestial Fortune": [
    "보상 확률",
    "서사급 아이템 및 능력 +5% / 전설급 능력 +1%",
  ],
  "Celestial Insight": ["필트오버 & 자운 챔피언 / 경험치", "경험치 +100%"],
  "Celestial Legends": ["지원 카드", "추가 아이템 +1"],
  "Star of Blessings": ["고귀한 구름감개 / 지하동굴 수거꾼", bonusEffect("I0040")],
  "Star of Bounty": ["시작 보너스 / 재생", "재생 +8"],
  "Star of Discovery": ["모험 중 얻은 추종자", bonusEffect("I0124")],
  "Star of Legends": ["지원 챔피언", bonusEffect("R0052")],
  "Star of Wonder": [
    "시작 덱 강화",
    "울부짖는 돌풍 / 초시계\n신성한 회오리바람 / 보석 건틀릿",
  ],
}, referenceMap);
