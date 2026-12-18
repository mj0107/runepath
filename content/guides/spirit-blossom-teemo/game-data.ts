import { constellation } from "../stars";
import { bonusEffect } from "../edition";
import map from "./constellation.generated";
export const sky = constellation(map, {
  "Rune Star": ["룬 별", "룬을 장착하면 해당 룬의 능력을 얻습니다."],
  "Star of Bounty": ["시작 보너스 / 넥서스 체력", "넥서스 체력 +20"],
  "Star of Bounty #2": ["영혼의 꽃 챔피언 / 시작 골드", "시작 골드 +50"],
  "Star of Bounty #3": ["영혼의 꽃 챔피언 / 재생", "재생 +2"],
  // Data Dragon 7_12_0에 I0150이 없어 인게임 툴팁을 사용한다.
  "Star of Legends": [
    "지원 챔피언",
    "무시무시한 얼굴\n사용: 적 덱에 이 유닛의 복사본 2장을 악몽 카드로 설치합니다.",
  ],
  "Star of Blessings": ["스트레스 방어", bonusEffect("I0049")],
  "Star of Discovery": ["모험 중 얻은 추종자", bonusEffect("I0034")],
  "Star of Discovery #2": [
    "모험 중 얻은 비용 3 이상 주문",
    bonusEffect("I0180"),
  ],
  "Star of Wonder": ["버섯 강아지", bonusEffect("I0034")],
  "Celestial Legends": ["지원 카드", "추가 아이템 +1"],
  "Celestial Fortune": [
    "보상 확률",
    "서사급 아이템 및 능력 +5% / 전설급 능력 +1%",
  ],
  "Celestial Bounty": [
    "영혼의 꽃 / 밴들 시티 챔피언 / 넥서스 체력",
    "넥서스 체력 +10",
  ],
  "Celestial Insight": ["영혼의 꽃 챔피언 / 경험치", "경험치 +200%"],
  "Gifts From Beyond: Teemo": [
    "저편에서 온 선물 10%",
    "다른 영혼의 꽃 챔피언이 게임 시작 시 10% 확률로 낚아채기! 생성",
  ],
  "Gifts From Beyond: Teemo II": [
    "저편에서 온 선물 20%",
    "다른 영혼의 꽃 챔피언이 게임 시작 시 20% 확률로 낚아채기! 생성",
  ],
});
