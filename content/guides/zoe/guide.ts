import { edition } from "../edition";
import wiki from "@/content/sources/wiki/zoe.json";
import relicGuide from "@/content/sources/runeterra-relics/zoe.json";
import regional from "@/content/sources/dcinside/680512.json";

export default edition(
  {
    revision: { version: "1.0.0", patch: "7.12", reviewedAt: "2026-12-17" },
    overview: {
      headline: "서로 다른 이름의 카드를 사용하세요",
      intro:
        "조이로 넥서스를 타격해 카드를 확보하고 서로 다른 카드를 써서 레벨 업하세요.",
      win: "레벨 업 조건 / 소환된 상태에서 이름이 다른 카드 10장을 사용해야 합니다.",
    },
    tactics: [
      [
        "첫 손패",
        "초반 후보는 우주의 그림꾼 / 반짝이는 개구쟁이 / 헤롱헤롱쿨쿨방울입니다. 선공이면 먼저 낼 유닛을, 후공이면 첫 공격을 막을 수단을 남기세요.",
      ],
      [
        "모험 중 선택",
        "천상 카드 선택 시 이미 사용한 이름과 마나 비용을 함께 확인하세요.",
      ],
    ],
    growth: [
      [
        "첫 목표 / 2성 천상의 전령",
        "시작 마나가 늘면 우주의 그림꾼 등 초반 카드를 더 일찍 쓸 수 있습니다.",
      ],
      [
        "3성 / 반짝반짝! II",
        "강화되는 효과 / 모험 시작: 이번 모험에서 모든 천상 카드 각각에 무작위 아이템 2개를 부여합니다.",
      ],
    ],
    builds: [
      {
        title: "메아리치는 영혼 / 우주 멍멍이!!!",
        condition: "6성 / 유물 슬롯 3개",
        slots: ["R0061", "R0180", "R0115"],
        tip: "사기 주사위 다시 받기로 저렴한 카드 생성 능력을 찾고, 메아리치는 영혼과 우주 멍멍이!!!(아우렐리온 솔 카드 포함 기원)로 서로 다른 이름 카드를 채워 레벨 업하세요.",
      },
      {
        title: "수호자의 서약 / 별 보석",
        condition: "유물 슬롯 3개",
        slots: ["R0064", "R0043", "R0043"],
        tip: "수호자의 서약으로 덱에 2레벨 챔피언을 섞고, 별 보석 두 개로 4코스트 할인받은 서로 다른 챔피언들을 차례로 내서 조이 레벨 업과 마무리를 동시에 노리세요.",
      },
    ],
  },
  {
    wiki,
    relicGuide,
    regional,
    cardSet: {
      title: "Data Dragon 카드",
      url: "https://dd.b.pvp.net/7_12_0/set3/ko_kr/data/set3-ko_kr.json",
    },
  },
);
