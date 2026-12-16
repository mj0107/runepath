import { edition } from "../edition";
import wiki from "@/content/sources/wiki/ambessa.json";
import relicGuide from "@/content/sources/runeterra-relics/ambessa.json";
import regional from "@/content/sources/dcinside/680508.json";

export default edition(
  {
    revision: { version: "1.0.0", patch: "7.12", reviewedAt: "2026-12-17" },
    overview: {
      headline: "같은 이름의 공격수를 모으세요",
      intro:
        "같은 유닛을 여러 장 확보하고 반복 공격으로 뒤에 나올 복사본까지 강화하세요.",
      win: "레벨 업 조건 / 5번 이상 공격했습니다. ",
    },
    tactics: [
      [
        "첫 손패",
        "초반 후보는 매디 / 군단 군악대 / 교활한 휩쓸기입니다. 선공이면 먼저 낼 유닛을, 후공이면 첫 공격을 막을 수단을 남기세요.",
      ],
      [
        "모험 중 선택",
        "새로운 추종자보다 자주 공격하는 유닛의 추가 사본을 고르세요.",
      ],
    ],
    growth: [
      [
        "첫 목표 / 2성 진형 훈련",
        "시작 마나가 늘면 매디 등 초반 카드를 더 일찍 쓸 수 있습니다.",
      ],
      [
        "3성 / 군사 훈련 II",
        "강화되는 효과 / 아군이 공격할 때, 같은 이름을 가진 아군들에게 어디에 있든 +1|+1을 부여합니다.",
      ],
    ],
    builds: [
      {
        title: "스웨인의 까마귀 군대 / 장전된 화약",
        condition: "유물 슬롯 3개",
        slots: ["R0104", "R0065", "R0062"],
        tip: "시작 피해로 암베사를 할인하고 첫 공격부터 강화에 참여시키세요.",
      },
      {
        title: "찾아낸 행운 / 완성형 마공학 핵",
        condition: "유물 슬롯 3개",
        slots: ["R0062", "R0125", "R0114"],
        tip: "주문 방어막으로 암베사를 지켜 다음 공격을 준비하세요.",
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
