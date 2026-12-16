import { edition } from "../edition";
import wiki from "@/content/sources/wiki/nami.json";
import relicGuide from "@/content/sources/runeterra-relics/nami.json";
import regional from "@/content/sources/dcinside/680511.json";

export default edition(
  {
    revision: { version: "1.0.0", patch: "7.12", reviewedAt: "2026-12-17" },
    overview: {
      headline: "네 번째 주문을 미리 정하세요",
      intro:
        "나미가 나온 뒤 값싼 주문부터 써서 다른 아군을 키우세요. 복사할 주문의 대상이 남는지도 확인하세요.",
      win: "레벨 업 조건 / 아군 나미가 전장에 있을 때 주문을 5번 이상 사용해야 합니다. ",
    },
    tactics: [
      [
        "첫 손패",
        "초반 후보는 문어수달 / 산호 괴물 / 몸값 재물입니다. 선공이면 먼저 낼 유닛을, 후공이면 첫 공격을 막을 수단을 남기세요.",
      ],
      [
        "모험 중 선택",
        "강화할 유닛을 확보하고 남는 마나를 주문 마나로 넘기세요.",
      ],
    ],
    growth: [
      [
        "첫 목표 / 2성 파도 소환",
        "시작 마나가 늘면 문어수달 등 초반 카드를 더 일찍 쓸 수 있습니다.",
      ],
      [
        "3성 / 파도를 견디세요 II",
        "강화되는 효과 / 주문을 사용하면 주문 마나를 1 회복합니다. 라운드마다 네 번째로 주문을 사용하면 같은 주문을 한 번 더 사용합니다.",
      ],
    ],
    builds: [
      {
        title: "별에게 선택받은 자 / 용맹의 찬가",
        condition: "유물 슬롯 3개",
        slots: ["R0058", "R0037", "R0085"],
        tip: "비밀 기술로 공격력 증가량을 키워 포착 불가 아군과 함께 마무리하세요.",
      },
      {
        title: "메아리치는 영혼 / 대장군의 대책",
        condition: "유물 슬롯 3개",
        slots: ["R0061", "R0020", "R0048"],
        tip: "챔피언 주문을 매 라운드 쓰되 복제 전에 손패 공간을 비우세요.",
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
