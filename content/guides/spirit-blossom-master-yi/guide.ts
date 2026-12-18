import { edition } from "../edition";
import wiki from "@/content/sources/wiki/spirit-blossom-master-yi.json";
import relicGuide from "@/content/sources/runeterra-relics/spirit-blossom-master-yi.json";
import regional from "@/content/sources/dcinside/680516.json";

export default edition(
  {
    revision: { version: "1.0.0", patch: "7.12", reviewedAt: "2026-12-17" },
    overview: {
      headline: "아군만 지정하는 주문을 모으세요",
      intro:
        "저비용 강화 주문으로 생기 부여를 반복한 뒤 성장한 아군으로 공격하세요.",
      win: "레벨 업 조건 / 아군을 대상으로 12회 지정했습니다.",
    },
    tactics: [
      [
        "첫 손패",
        "초반 후보는 영혼의 구도자 / 타락한 제자 / 유체화입니다. 선공이면 먼저 낼 유닛을, 후공이면 첫 공격을 막을 수단을 남기세요.",
      ],
      [
        "모험 중 선택",
        "아군과 적을 동시에 지정하는 주문은 '아군만을 대상으로 지정' 조건이 발동하지 않으니 주의하세요.",
      ],
    ],
    growth: [
      [
        "첫 목표 / 2성 지혜의 결실",
        "시작 마나가 늘면 영혼의 구도자 등 초반 카드를 더 일찍 쓸 수 있습니다.",
      ],
      [
        "3성 / 두 번째 가르침",
        "강화되는 효과 / 아군만을 대상으로 지정하는 주문을 사용하면 생기 부여를 합니다.",
      ],
    ],
    builds: [
      {
        title: "비밀 기술 / 내면의 야수",
        condition: "유물 슬롯 3개",
        slots: ["R0085", "R0080", "R0098"],
        rune: { id: "P0891" },
        tip: "비밀 기술로 아군 지정 주문의 능력치 상승을 두 배로 키우고, 내면의 야수 압도로 수비를 뚫어 넥서스에 피해를 주세요.",
      },
      {
        title: "천벌자리의 보물 / 장전된 화약",
        condition: "유물 슬롯 3개",
        slots: ["R0012", "R0065", "R0012"],
        rune: { id: "P0059", required: true },
        tip: "먼저 적 넥서스에 피해를 입혀 약탈 할인을 켠 뒤 마스터 이를 싸게 내고, 아낀 마나로 아군 강화 주문을 돌리세요.",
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
