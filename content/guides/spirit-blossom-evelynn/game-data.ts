import { constellation } from "../stars";
import { bonusEffect } from "../edition";
import map from "./constellation.generated";
export const sky = constellation(map, {
  "Rune Star": ["룬 별", "룬을 장착하면 해당 룬의 능력을 얻습니다."],
  "Star of Bounty": ["시작 보너스 / 재생", "재생 +8"],
  "Star of Bounty #2": ["영혼의 꽃 챔피언 / 다시 받기", "다시 받기 +1"],
  "Star of Bounty #3": ["영혼의 꽃 챔피언 / 시작 골드", "시작 골드 +50"],
  "Star of Legends": ["지원 챔피언", bonusEffect("R0092")],
  "Star of Blessings": ["손짓하는 시선", bonusEffect("I0049")],
  "Star of Discovery": ["모험 중 얻은 추종자", bonusEffect("I0147")],
  "Star of Discovery #2": ["모험 중 얻은 주문", bonusEffect("I0066")],
  "Star of Wonder": ["현혹", bonusEffect("I0064")],
  "Celestial Legends": ["지원 카드", "추가 아이템 +1"],
  "Celestial Fortune": [
    "보상 확률",
    "서사급 아이템 및 능력 +5% / 전설급 능력 +1%",
  ],
  "Celestial Bounty": [
    "영혼의 꽃 / 룬테라 챔피언 / 넥서스 체력",
    "넥서스 체력 +10",
  ],
  "Celestial Insight": ["영혼의 꽃 챔피언 / 경험치", "경험치 +200%"],
  "Gifts From Beyond: Evelynn": [
    "저편에서 온 선물 10%",
    "다른 영혼의 꽃 챔피언이 게임 시작 시 10% 확률로 손짓하는 시선 생성 / 비용 3",
  ],
  "Gifts From Beyond: Evelynn II": [
    "저편에서 온 선물 20%",
    "다른 영혼의 꽃 챔피언이 게임 시작 시 20% 확률로 손짓하는 시선 생성 / 비용 3",
  ],
});
