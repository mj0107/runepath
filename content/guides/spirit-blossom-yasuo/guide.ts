import { edition } from "../edition";
import wiki from "@/content/sources/wiki/spirit-blossom-yasuo.json";
import relicGuide from "@/content/sources/runeterra-relics/spirit-blossom-yasuo.json";
import regional from "@/content/sources/dcinside/680516.json";

export default edition(
  {
    revision: { version: "1.0.0", patch: "7.12", reviewedAt: "2026-12-17" },
    overview: {
      headline: "폭풍 전달자가 된 카드를 확인하세요",
      intro:
        "손패의 폭풍 전달자를 먼저 사용하고 다음 전달자를 이어 쓸 마나를 남겨 두세요.",
      win: "폭풍 결집을 15회 이상 시전하면 동생으로 레벨 업합니다. 시전 횟수만큼 영혼의 꽃 야스오의 비용도 함께 줄어들며 레벨 업 뒤에는 공격할 때마다 최강인 적을 소멸시켜 전장을 장악합니다.",
    },
    tactics: [
      [
        "첫 손패",
        "영감을 주는 스승과 깨어난 영혼을 우선 남겨 초반 수비와 성장을 챙기세요. 영혼과의 교감은 마나가 모인 뒤 폭풍 전달자를 확보하는 카드이므로 초반에는 저비용 유닛을 먼저 잡는 편이 안정적입니다.",
      ],
      [
        "운영 주의점",
        "손패에 고비용 카드만 남아 있으면 폭풍 전달자가 지정되어도 바로 쓰기 어렵습니다. 저비용 카드를 적절히 남겨 폭풍 결집 연계가 끊기지 않게 관리하세요.",
      ],
    ],
    growth: [
      [
        "2성 성찰의 바람",
        "시작 마나가 1 늘어나고 챔피언을 사용할 때마다 카드 1장을 뽑아 폭풍 전달자로 만듭니다. 손패가 마르지 않으면서 폭풍 결집 횟수도 더 안정적으로 쌓을 수 있습니다.",
      ],
      [
        "3성 폭풍전야 II",
        "1성에서는 라운드 시작에만 폭풍 전달자가 지정되지만 3성에서는 폭풍 전달자를 사용한 직후에도 손패에 새 전달자가 생깁니다. 마나가 허락하는 한 한 라운드에 폭풍 결집을 연달아 시전해 영혼의 꽃 야스오 소환과 레벨 업을 크게 앞당길 수 있습니다.",
      ],
    ],
    builds: [
      {
        title: "야스오의 바람검 / 완성형 마공학 핵",
        condition: "유물 슬롯 3개",
        slots: ["R0103", "R0125", "R0020"],
        rune: { id: "P0084" },
        tip: "완성형 마공학 핵의 업그레이드와 대장군의 대책이 주는 챔피언 주문으로 매 라운드 폭풍 결집 횟수를 꾸준히 쌓으세요. 야스오의 바람검으로 귀환시킨 적의 비용까지 늘려 두면 상대의 재전개를 늦추기 좋습니다.",
      },
      {
        title: "완성형 마공학 핵 / 주문술사의 교향곡",
        condition: "유물 슬롯 3개",
        slots: ["R0125", "R0086", "R0066"],
        tip: "완성형 마공학 핵과 주문술사의 교향곡이 만들어 주는 0비용 주문으로 폭풍 결집을 연달아 발동하세요. 영혼의 꽃 야스오를 일찍 낸 뒤에는 차원문 친구들로 뽑은 대형 아군을 앞세워 전장을 굳힐 수 있습니다.",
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
