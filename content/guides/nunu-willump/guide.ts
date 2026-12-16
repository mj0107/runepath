import { edition } from "../edition";
import wiki from "@/content/sources/wiki/nunu-willump.json";
import relicGuide from "@/content/sources/runeterra-relics/nunu-willump.json";
import regional from "@/content/sources/dcinside/652161.json";

export default edition(
  {
    revision: { version: "1.0.0", patch: "7.12", reviewedAt: "2026-12-17" },
    overview: {
      headline: "덱을 키운 다음 설인을 뽑으세요",
      intro:
        "작은 유닛을 먼저 사용해 덱을 강화하고 뒤이어 뽑은 대형 유닛으로 공격하세요.",
      win: "레벨 업 조건 / 눈덩이 넷 이상을 소환해야 합니다. 레벨 업하면, 최강인 눈덩이 하나를 뽑습니다.",
    },
    tactics: [
      [
        "첫 손패",
        "초반 후보는 눈사람 누누와 눈덩이 윌럼프 / 프렐요드의 설화 지킴이 / 눈덩이 팡팡팡입니다. 선공이면 먼저 낼 유닛을, 후공이면 첫 공격을 막을 수단을 남기세요.",
      ],
      [
        "모험 중 선택",
        "설인만 기다리다 초반에 체력을 잃지 않도록 방어할 유닛을 먼저 내세요.",
      ],
    ],
    growth: [
      [
        "첫 목표 / 2성 설인 마법",
        "시작 마나가 늘면 눈사람 누누와 눈덩이 윌럼프 등 초반 카드를 더 일찍 쓸 수 있습니다.",
      ],
      [
        "3성 / 프렐요드의 부름 II",
        "강화되는 효과 / 유닛을 사용하면 덱에 있는 모든 아군에게 +1|+1을 부여합니다. 해당 유닛이 설인이거나 비용이 5 이상이면 대신 덱에 있는 모든 아군에게 +2|+2를 부여합니다. (둘 다 해당 시 +3|+3 부여)",
      ],
    ],
    builds: [
      {
        title: "죽음의 항거 / 유령 가위",
        condition: "유물 슬롯 3개",
        slots: ["R0059", "R0092", "R0045"],
        tip: "오른쪽에 큰 아군을 배치해 복사와 흡수로 공격력을 집중하세요.",
      },
      {
        title: "타락한 별 조각 / 수호자의 보주",
        condition: "유물 슬롯 3개",
        slots: ["R0045", "R0052", "R0013"],
        tip: "소환으로 덱을 더 강화하고 주문 마나는 눈덩이에 쓰세요.",
      },
    ],
    acquisition:
      "조합은 RuneterraRelics에서 골랐습니다. 운영과 육성 순서는 룬길잡이의 편집 판단입니다.",
  },
  {
    wiki,
    relicGuide,
    regional,
    cardSet: {
      title: "Data Dragon 카드",
      url: "https://dd.b.pvp.net/7_12_0/tpoc/ko_kr/data/tpoc-ko_kr.json",
    },
  },
);
