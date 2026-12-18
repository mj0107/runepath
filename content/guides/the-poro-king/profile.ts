import cards from "./cards.json";
import preview from "./preview.generated.json";
import { championProfile } from "../edition";
export const profile = championProfile({
  cards: {
    // Data Dragon 7_12_0 미수록 카드 (공식 한국어 카드 추가 전 텍스트 툴팁)
    "포로 유인": {
      description: "비용 4 / 신속 주문\n아군 포로들이 적 하나를 타격합니다.",
    },
    ...cards,
  },
  preview,
  ...({
    slug: "the-poro-king",
    style: "밸런스",
    difficulty: 1,
    viewport: [0, 1024, 1000, 650],
  } as const),
});
