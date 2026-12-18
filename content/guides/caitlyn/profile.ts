import cards from "./cards.json";
import preview from "./preview.generated.json";
import { championProfile } from "../edition";
export const profile = championProfile({
  cards: {
    // Data Dragon 7_12_0 미수록 카드 (공식 한국어 카드 추가 전 텍스트 툴팁)
    "애완 웜프": {
      description:
        "비용 1 / 추종자 2|1\n소환 시 적 덱의 맨 위 카드 10장 중 무작위 카드에 섬광탄 함정 둘을 설치합니다.",
    },
    ...cards,
  },
  preview,
  ...({
    slug: "caitlyn",
    style: "방어형",
    difficulty: 2,
    viewport: [526, 953, 1281, 817],
  } as const),
});
