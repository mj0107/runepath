import cards from "./cards.json";
import preview from "./preview.generated.json";
import { championProfile } from "../edition";
export const profile = championProfile({
  cards: {
    // Data Dragon 7_12_0 미수록 카드 (공식 한국어 카드 추가 전 텍스트 툴팁)
    빵야빵야: {
      description: "비용 2 / 즉발 주문\n유닛 하나에게 피해를 3 입힙니다.",
    },
    ...cards,
  },
  preview,
  ...({
    slug: "jinx",
    style: "공격형",
    difficulty: 1,
    viewport: [238, 788, 1500, 650],
  } as const),
});
