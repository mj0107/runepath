import { constellation } from "../stars";
import { bonusEffect } from "../edition";
import map from "./constellation.generated";
export const sky = constellation(map, {
  "Rune Star": ["룬 별", "룬을 장착하면 해당 룬의 능력을 얻습니다."],
  "Star of Bounty": ["시작 보너스 / 재생", "재생 +8"],
  "Star of Bounty #2": ["영혼의 꽃 챔피언 / 넥서스 체력", "넥서스 체력 +5"],
  "Star of Bounty #3": ["영혼의 꽃 챔피언 / 시작 골드", "시작 골드 +50"],
  "Star of Legends": ["지원 챔피언", bonusEffect("R0058")],
  "Star of Blessings": ["유체화", bonusEffect("I0006")],
  "Star of Discovery": ["모험 중 얻은 유닛", bonusEffect("I0126")],
  "Star of Discovery #2": ["모험 중 얻은 아군 대상 주문", bonusEffect("I0195")],
  "Star of Wonder": ["검사의 유령", bonusEffect("I0007")],
  "Celestial Legends": ["지원 카드", "추가 아이템 +1"],
  "Celestial Fortune": [
    "보상 확률",
    "서사급 아이템 및 능력 +5% / 전설급 능력 +1%",
  ],
  "Celestial Bounty": [
    "영혼의 꽃 / 아이오니아 챔피언 / 시작 골드",
    "시작 골드 +100",
  ],
  "Celestial Insight": ["영혼의 꽃 챔피언 / 경험치", "경험치 +200%"],
  "Gifts From Beyond: Master Yi": [
    "저편에서 온 선물 10%",
    "다른 영혼의 꽃 챔피언이 게임 시작 시 10% 확률로 슬픔의 가르침 생성",
  ],
  "Gifts From Beyond: Master Yi II": [
    "저편에서 온 선물 20%",
    "다른 영혼의 꽃 챔피언이 게임 시작 시 20% 확률로 슬픔의 가르침 생성",
  ],
});
