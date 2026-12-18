import { edition } from "../edition";
import wiki from "@/content/sources/wiki/mel.json";
import relicGuide from "@/content/sources/runeterra-relics/mel.json";
import regional from "@/content/sources/dcinside/680508.json";

export default edition(
  {
    revision: { version: "1.0.0", patch: "7.12", reviewedAt: "2026-12-17" },
    overview: {
      headline: "체력이 낮은 적을 주문으로 마무리하세요",
      intro:
        "교전으로 적의 체력을 깎은 뒤 주문 처치로 다른 적과 넥서스까지 노리세요.",
      win: "레벨 업 조건 / 서로 다른 주문 3개를 두 번 사용해야 합니다.",
    },
    tactics: [
      [
        "첫 손패",
        "초반 후보는 레스트 / 발명 신동 / 울부짖는 돌풍입니다. 선공이면 먼저 낼 유닛을, 후공이면 첫 공격을 막을 수단을 남기세요.",
      ],
      [
        "모험 중 선택",
        "여러 적을 한꺼번에 약화할 수 있는 피해 주문을 챙기세요.",
      ],
    ],
    growth: [
      [
        "첫 목표 / 2성 힘과 전략",
        "시작 마나가 늘면 레스트 등 초반 카드를 더 일찍 쓸 수 있습니다.",
      ],
      [
        "3성 / 진보를 위한 희생 II",
        "강화되는 효과 / 유닛을 주문으로 처치하면 모든 적과 적 넥서스에 피해를 2씩 입힙니다.",
      ],
    ],
    builds: [
      {
        title: "메아리치는 영혼 / 드레드웨이 추격포",
        condition: "유물 슬롯 3개",
        slots: ["R0061", "R0021", "R0021"],
        tip: "드레드웨이 추격포로 얻는 경고 사격은 넥서스 타격과 스택용으로 쓰고, 적 유닛을 처치해 3성 광역 피해를 터뜨릴 주문은 따로 남기세요.",
      },
      {
        title: "화학공학 복제기 / 사라진 양피지",
        condition: "유물 슬롯 3개",
        slots: ["R0048", "R0015", "R0020"],
        tip: "사라진 양피지로 주문 마나를 채운 뒤 마나 보석 6개부터 주문을 복제할 때, 첫 주문에 적이 죽어 두 번째 주문 대상이 사라지지 않도록 주의하세요.",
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
