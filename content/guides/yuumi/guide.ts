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
      win: "레벨 업 조건 / 이 유닛 또는 이 유닛에게 밀착당한 유닛이 3번 공격해야 합니다.",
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
        tip: "왕가의 간식 할인을 노려 포로에게 유미를 밀착시키면, 돌풍의 정찰과 완성형 마공학 핵 업그레이드(운명·3성 발동)가 겹쳐 순식간에 커집니다.",
      },
      {
        title: "그림자의 사도 / 서큐버스의 낙인",
        condition: "6성 / 유물 슬롯 3개",
        slots: ["R0060", "R0053", "R0079"],
        tip: "부흐루의 영혼으로 강해진 비용 1 아군을 여러 명 깔아 그림자의 사도로 유미를 싸게 내고, 밀착 대상이 죽어 유미가 돌아와도 바로 다음 아군에 붙이세요.",
      },
    ],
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
