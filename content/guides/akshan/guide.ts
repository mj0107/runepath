import { edition } from "../edition";
import wiki from "@/content/sources/wiki/akshan.json";
import relicGuide from "@/content/sources/runeterra-relics/akshan.json";
import regional from "@/content/sources/dcinside/680513.json";

export default edition(
  {
    revision: { version: "1.0.0", patch: "7.12", reviewedAt: "2026-12-17" },
    overview: {
      headline: "전투와 아군 지정을 같은 턴에 쓰세요",
      intro:
        "아크샨으로 타격하고 아군을 대상으로 주문을 써 명소 보상을 앞당기세요.",
      win: "레벨 업 조건 / 군주의 궁전의 초읽기를완료해야 합니다. 레벨 업하면군주의 보물 하나를 소환합니다.",
    },
    tactics: [
      [
        "첫 손패",
        "초반 후보는 보물 사냥꾼 / 도굴꾼 바바라 / 면죄부입니다. 선공이면 먼저 낼 유닛을, 후공이면 첫 공격을 막을 수단을 남기세요.",
      ],
      [
        "모험 중 선택",
        "보상을 두 번 받을 때 손패가 넘치지 않게 저비용 카드를 먼저 쓰세요.",
      ],
    ],
    growth: [
      [
        "첫 목표 / 2성 감시자 업무",
        "시작 마나가 늘면 보물 사냥꾼 등 초반 카드를 더 일찍 쓸 수 있습니다.",
      ],
      [
        "3성 / 악당 처단 II",
        "강화되는 효과 / 아군의 초읽기 완료 효과를 두 번 발동합니다.아군 명소의 초읽기가 진행되면 이 라운드에 모든 아군에게 +1|+0을 일시 부여합니다.",
      ],
    ],
    builds: [
      {
        title: "완성형 마공학 핵 / 별에게 선택받은 자",
        condition: "유물 슬롯 3개",
        slots: ["R0125", "R0058", "R0061"],
        tip: "생성 카드를 써서 아크샨을 강화하고 명소를 진행하세요.",
      },
      {
        title: "추적자의 검 / 크라운가드 유산",
        condition: "유물 슬롯 3개",
        slots: ["R0040", "R0001", "R0013"],
        tip: "추가 타격으로 초읽기를 끝낼 수 있다면 공격 토큰부터 쓰세요.",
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
      url: "https://dd.b.pvp.net/7_12_0/set4/ko_kr/data/set4-ko_kr.json",
    },
  },
);
