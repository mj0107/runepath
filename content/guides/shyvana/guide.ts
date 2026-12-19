import { edition } from "../edition";
import wiki from "@/content/sources/wiki/shyvana.json";
import relicGuide from "@/content/sources/runeterra-relics/shyvana.json";
import regional from "@/content/sources/dcinside/652160.json";

export default edition(
  {
    revision: { version: "1.0.0", patch: "7.12", reviewedAt: "2026-12-17" },
    overview: {
      headline: "용을 낼 때 처치할 적을 남기세요",
      intro: "소환 타격으로 약한 적을 정리하고 분노로 강해진 용 아군을 앞세우세요.",
      win: "용 아군들이 피해를 16 이상 입히면 용 쉬바나로 레벨 업합니다. 이후 공격할 때마다 이 라운드에 +2|+2를 얻고 비용이 2인 일회용 맹렬한 타격을 손에 생성해 적을 계속 압박합니다.",
    },
    tactics: [
      [
        "첫 손패",
        "용의 한 끼를 미리 깔아 두면 다음 용을 낼 때 바로 타격해 피해를 쌓고 카드 1장도 뽑을 수 있습니다. 초반 전장 싸움이 필요할 때는 용 감시단 장교나 대결을 함께 남겨 도전자 각을 잡으세요.",
      ],
      [
        "운영 주의점",
        "가장 약한 적에게 보호막이 있다면 용을 내기 전에 먼저 벗기세요. 보호막에 막히면 소환 타격 피해와 분노 발동을 놓치게 됩니다.",
      ],
    ],
    growth: [
      [
        "2성 일족의 분노",
        "시작 마나가 1 늘어나고 모든 아군 용이 분노를 얻습니다. 분노로 얻는 능력치가 전장과 손에 있는 모든 용 아군에게 공유되어 뒤이어 나오는 용까지 한꺼번에 강해집니다.",
      ],
      [
        "3성 용의 숨결 II",
        "용 소환 시 최약인 적에게 주는 효과가 1성의 고정 피해 3에서 직접 타격으로 바뀝니다. 강해진 용의 공격력이 그대로 들어가고 쉬바나의 레벨 업 피해량과 분노 처치까지 함께 챙기기 쉬워집니다.",
      ],
    ],
    builds: [
      {
        title: "메아리치는 영혼 / 수호자의 보주",
        condition: "6성 / 유물 슬롯 3개",
        slots: ["R0061", "R0052", "R0052"],
        tip: "메아리치는 영혼으로 덱에 쉬바나를 늘려 반복 소환하세요. 소환할 때마다 수호자의 보주 두 개의 서사급 아이템과 3성의 소환 타격이 동시에 발동합니다.",
      },
      {
        title: "대장군의 대책 / 추적자의 검",
        condition: "3성 / 유물 슬롯 3개",
        slots: ["R0020", "R0040", "R0001"],
        tip: "추적자의 검의 소환 타격만으로 바로 레벨 업할 상황이라면 공격 토큰을 먼저 쓰세요. 공격을 마친 뒤 쉬바나를 내야 크라운가드 유산의 결집을 온전히 활용할 수 있습니다.",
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
