import { constellation } from "../stars";
import { bonusEffect } from "../edition";
import map from "./constellation.generated";
export const sky = constellation(map, {
  "Rune Star": ["룬 별", "룬을 장착하면 해당 룬의 능력을 얻습니다."],
  "Star of Bounty": ["시작 보너스 / 부활", "부활 +1"],
  "Star of Bounty #2": ["영혼의 꽃 챔피언 / 넥서스 체력", "넥서스 체력 +5"],
  "Star of Bounty #3": ["영혼의 꽃 챔피언 / 다시 받기", "다시 받기 +1"],
  "Star of Legends": ["지원 챔피언", bonusEffect("I0012")],
  "Star of Blessings": ["운명의 꽃잎", bonusEffect("I0065")],
  "Star of Discovery": ["모험 중 얻은 비용 5 이상 주문", bonusEffect("I0172")],
  "Star of Discovery #2": [
    "모험 중 얻은 비용 3 이상 추종자",
    bonusEffect("I0078"),
  ],
  "Star of Wonder": ["정기 도둑", bonusEffect("I0125")],
  "Celestial Legends": ["지원 카드", "추가 아이템 +1"],
  "Celestial Fortune": [
    "보상 확률",
    "서사급 아이템 및 능력 +5% / 전설급 능력 +1%",
  ],
  "Celestial Bounty": [
    "영혼의 꽃 / 아이오니아 챔피언 / 다시 받기",
    "다시 받기 +1",
  ],
  "Celestial Insight": ["영혼의 꽃 챔피언 / 경험치", "경험치 +200%"],
  "Gifts From Beyond: Ahri": [
    "저편에서 온 선물 10%",
    "다른 영혼의 꽃 챔피언이 게임 시작 시 10% 확률로 운명의 꽃잎 생성",
  ],
  "Gifts From Beyond: Ahri II": [
    "저편에서 온 선물 20%",
    "다른 영혼의 꽃 챔피언이 게임 시작 시 20% 확률로 운명의 꽃잎 생성",
  ],
});
