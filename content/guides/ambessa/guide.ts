import { edition } from "../edition";
import wiki from "@/content/sources/wiki/ambessa.json";
import relicGuide from "@/content/sources/runeterra-relics/ambessa.json";
import regional from "@/content/sources/dcinside/680508.json";

export default edition(
  {
    revision: { version: "1.0.0", patch: "7.12", reviewedAt: "2026-12-17" },
    overview: {
      headline: "같은 이름의 유닛을 모아 공격하세요",
      intro:
        "같은 유닛을 여러 장 확보해 반복해서 공격하면 전장과 덱의 복사본까지 함께 강해집니다.",
      win: "아군으로 5번 이상 공격하면 암베사가 레벨 업합니다. 레벨 업하면 매 라운드 처음으로 적을 처치할 때마다 결집해 공격을 이어 갈 수 있습니다.",
    },
    tactics: [
      [
        "첫 손패",
        "초반 공격 횟수를 채울 1비용 매디와 아군에게 선제공격을 주는 군단 군악대를 우선 남기세요. 교활한 휩쓸기는 1비용으로 적을 기절시키고 파멸의 일격까지 만들어 주므로 수비와 제거가 필요할 때 든든합니다.",
      ],
      [
        "모험 중 선택",
        "새 추종자를 늘리기보다 자주 공격하는 기존 유닛의 복사본을 고르는 편이 좋습니다. 같은 이름의 유닛이 많을수록 군사 훈련의 강화 효율이 높아집니다.",
      ],
    ],
    growth: [
      [
        "2성 진형 훈련",
        "시작 마나가 1 늘고 매 라운드 시작 시 손에 징병이 생성됩니다. 이미 징병을 들고 있으면 비용이 1 줄어들어 같은 이름의 유닛을 전장에 복사하기 쉬워집니다.",
      ],
      [
        "3성 군사 훈련 II",
        "1성에서는 공격 시 같은 이름 아군에게 +1|+0만 주지만 3성에서는 +1|+1로 체력까지 함께 오릅니다. 공격을 반복해도 아군이 교전에서 훨씬 오래 버팁니다.",
      ],
    ],
    builds: [
      {
        title: "스웨인의 까마귀 군대 / 장전된 화약",
        condition: "유물 슬롯 3개",
        slots: ["R0104", "R0065", "R0062"],
        tip: "스웨인의 까마귀 군대가 게임 시작 시 적 넥서스에 피해를 줘 장전된 화약의 약탈 조건을 바로 채웁니다. 비용이 줄어든 암베사를 일찍 꺼내 첫 공격부터 같은 이름 강화를 쌓으세요.",
      },
      {
        title: "찾아낸 행운 / 완성형 마공학 핵",
        condition: "유물 슬롯 3개",
        slots: ["R0062", "R0125", "R0114"],
        tip: "칠흑의 방패가 부여하는 주문 방어막으로 암베사를 처치하려는 적 주문을 막아 내세요. 완성형 마공학 핵과 찾아낸 행운으로 암베사를 키우면 다음 공격까지 안정적으로 이어 갑니다.",
      },
    ],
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
