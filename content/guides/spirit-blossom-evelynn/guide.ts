import { edition } from "../edition";
import wiki from "@/content/sources/wiki/spirit-blossom-evelynn.json";
import relicGuide from "@/content/sources/runeterra-relics/spirit-blossom-evelynn.json";
import regional from "@/content/sources/dcinside/680516.json";

export default edition(
  {
    revision: { version: "1.0.0", patch: "7.12", reviewedAt: "2026-12-17" },
    overview: {
      headline: "타격할 아군을 여러 명 준비하세요",
      intro:
        "아군 타격으로 손짓하는 시선을 생성하고 추가 타격으로 비용을 줄여 적 유닛을 빼앗으세요.",
      win: "빼앗은 아군들이 4번 이상 타격하면 비애를 먹는 자로 레벨 업합니다. 이후에는 빼앗은 아군 모두가 여파 4를 얻어 공격할 때마다 적 넥서스에 큰 피해를 줄 수 있습니다.",
    },
    tactics: [
      [
        "첫 손패",
        "그림자 사기꾼은 포착 불가로 안전하게 타격하면서 빼앗은 아군과 하루살이 아군까지 강화해 줍니다. 운명에 간청하는 자와 군도의 표식을 함께 잡으면 초반부터 적 추종자를 매혹해 교전 주도권을 가져올 수 있습니다.",
      ],
      [
        "모험 중 선택",
        "보상을 고를 때는 한 번에 큰 피해를 주는 유닛보다 여러 번 타격할 수 있는 유닛이 유리합니다.",
      ],
    ],
    growth: [
      [
        "2성 유혹",
        "시작 마나가 1 늘어나고 빼앗은 아군 모두가 +2|+0을 얻습니다. 초반에 뺏어 온 적 유닛도 공격력이 높은 유닛이 되어 레벨 업 조건인 타격 4회를 채우기 쉬워집니다.",
      ],
      [
        "3성 내 거야! II",
        "아군 타격으로 생성되는 손짓하는 시선의 기본 비용이 6으로 낮아져 1성보다 훨씬 빨리 비용을 줄일 수 있습니다. 몇 번만 타격해도 적의 핵심 유닛을 손쉽게 빼앗을 수 있습니다.",
      ],
    ],
    builds: [
      {
        title: "흡수된 비애 / 바위의 위력",
        condition: "유물 슬롯 3개",
        slots: ["R0138", "R0091", "R0113"],
        rune: { id: "P0857" },
        tip: "바위의 위력으로 위엄과 체력을 보태고 흡수된 비애로 적 체력을 깎아 매혹하기 쉬운 상태로 만드세요. 이후 숨겨진 고서로 회복한 주문 마나를 써서 비용이 줄어든 손짓하는 시선을 바로 이어 쓰기 좋습니다.",
      },
      {
        title: "비밀 기술 / 메아리치는 영혼",
        condition: "유물 슬롯 3개",
        slots: ["R0085", "R0061", "R0080"],
        tip: "비밀 기술로 주문 강화량을 두 배로 키워 빼앗은 아군을 강하게 만드세요. 메아리치는 영혼으로 챔피언 주문을 자주 돌리고 내면의 야수의 압도로 넥서스를 뚫으면 다음 손짓하는 시선 비용도 함께 줄어듭니다.",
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
