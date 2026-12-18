import { constellation } from "../stars";
import { bonusEffect } from "../edition";
import map from "./constellation.generated";
export const sky = constellation(map, {
  "Star of Bounty": [
    "시작 보너스 / 다시 받기",
    "다시 받기 +1 / 시작 골드 +100",
  ],
  // Data Dragon 7_12_0에 The Sheriff of Piltover 아이템 및 생성 주문(99PZ125)이 없어 한국어 툴팁을 사용한다.
  "Star of Legends": [
    "지원 챔피언",
    "필트오버의 보안관\n소환 시 손에 필트오버의 보안관 1장을 생성합니다.\n생성 주문(비용 2 / 즉발 주문): 적 덱의 각 카드에 섬광탄 함정 하나를 설치합니다.",
  ],
  // Data Dragon 7_12_0에 99PZ114 카드가 없어 인게임 한국어 명칭을 사용한다.
  "Star of Blessings": ["애완 웜프", bonusEffect("I0012")],
  "Star of Discovery": ["모험 중 얻은 추종자", bonusEffect("I0016")],
  "Star of Wonder": ["고급 정보", bonusEffect("I0057")],
  "Celestial Legends": ["지원 카드", "추가 아이템 +1"],
  "Celestial Fortune": [
    "보상 확률",
    "서사급 아이템 및 능력 +5% / 전설급 능력 +1%",
  ],
  "Celestial Bounty": ["필트오버 & 자운 챔피언 / 다시 받기", "다시 받기 +1"],
  "Celestial Insight": ["필트오버 & 자운 챔피언 / 경험치", "경험치 +100%"],
});
