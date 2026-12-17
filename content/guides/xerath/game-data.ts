import footage from "@/content/sources/bilibili/xerath.json";
import { constellation } from "../stars";
import { bonusEffect } from "../edition";
import map from "./constellation.generated";
export const sky = constellation(map, {
  "Celestial Bounty": ["슈리마 챔피언 / 시작 골드", "시작 골드 +100"],
  "Celestial Fortune": [
    "보상 확률",
    "서사급 아이템 및 능력 +5% / 전설급 능력 +1%",
  ],
  "Celestial Insight": ["슈리마 챔피언 / 경험치", "경험치 +100%"],
  "Celestial Legends": ["지원 카드", "추가 아이템 +1"],
  "Star of Blessings": [
    "시작 덱 강화",
    "비전 의식 / 보석 건틀릿\n황무지를 걷는 자 / 점진적 성장",
  ],
  "Star of Bounty": [
    "시작 보너스 / 다시 받기",
    "다시 받기 +1 / 시작 골드 +100",
  ],
  "Star of Discovery": [
    "대지의 파동 / 모험 중 얻은 비용 3 이상 주문",
    bonusEffect("I0094"),
  ],
  "Star of Legends": ["지원 챔피언", bonusEffect("I0067")],
  "Star of Wonder": [
    "모험 중 얻은 명소",
    "균형의 수정 / 연금술사의 소이탄 / 망원형 개조 중 하나",
  ],
}, footage);
