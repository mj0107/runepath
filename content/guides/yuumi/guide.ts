import { edition } from "../edition";
import wiki from "@/content/sources/wiki/yuumi.json";
import relicGuide from "@/content/sources/runeterra-relics/yuumi.json";
import regional from "@/content/sources/dcinside/652163.json";

export default edition(
  {
    revision: { version: "1.0.0", patch: "7.12", reviewedAt: "2026-12-17" },
    overview: {
      headline: "오래 살아남을 아군에게 밀착하세요",
      intro:
        "같은 아군을 매 라운드 지정해 운명으로 키우고 유미의 밀착 강화를 더하세요.",
      win: "레벨 업 조건 / 이 유닛 또는 이 유닛에게 밀착당한 유닛이 3번 공격해야 합니다. ",
    },
    tactics: [
      [
        "첫 손패",
        "초반 후보는 요들 수습 기사 / 산양 / 요정 새싹입니다. 선공이면 먼저 낼 유닛을, 후공이면 첫 공격을 막을 수단을 남기세요.",
      ],
      [
        "모험 중 선택",
        "한 라운드에 강화 주문을 몰아 쓰면 다음 운명 발동이 늦어집니다.",
      ],
    ],
    growth: [
      [
        "첫 목표 / 2성 수많은 친구",
        "시작 마나가 늘면 요들 수습 기사 등 초반 카드를 더 일찍 쓸 수 있습니다.",
      ],
      [
        "3성 / 할 수 있어 II",
        "강화되는 효과 / 모든 아군이 운명 효과를 가집니다. 운명 효과를 지닌 아군을 대상으로 지정하면 추가로 +1|+1을 부여합니다.",
      ],
    ],
    builds: [
      {
        title: "왕가의 간식 / 돌풍",
        condition: "유물 슬롯 3개",
        slots: ["R0151", "R0050", "R0125"],
        tip: "포로에게 유미를 붙여 키워드가 쌓일 시간을 버세요.",
      },
      {
        title: "그림자의 사도 / 서큐버스의 낙인",
        condition: "6성 / 유물 슬롯 3개",
        slots: ["R0060", "R0053", "R0079"],
        tip: "비용이 1인 아군을 여러 명 확보해 유미가 돌아와도 새 대상을 마련하세요.",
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
      url: "https://dd.b.pvp.net/7_12_0/set5/ko_kr/data/set5-ko_kr.json",
    },
  },
);
