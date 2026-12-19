import { edition } from "../edition";
import wiki from "@/content/sources/wiki/spirit-blossom-teemo.json";
import relicGuide from "@/content/sources/runeterra-relics/spirit-blossom-teemo.json";
import regional from "@/content/sources/dcinside/680516.json";

export default edition(
  {
    revision: { version: "1.0.0", patch: "7.12", reviewedAt: "2026-12-17" },
    overview: {
      headline: "상대가 뽑기 전에 손을 비우세요",
      intro:
        "함정이 발동할 때마다 비용이 줄어든 상대 카드의 복사본을 얻습니다. 손패가 넘치지 않게 쓸 수 있는 일회용 카드부터 처리하세요.",
      win: "상대가 함정에 걸린 카드를 5장 뽑으면 장난꾸러기 왕으로 레벨 업합니다. 이후에는 넥서스 타격으로도 독버섯을 심고 상대가 함정 카드를 뽑을 때마다 모든 적에게 피해를 3 입혀 전장까지 정리합니다.",
    },
    tactics: [
      [
        "첫 손패",
        "버섯 강아지로 초반부터 적 덱에 독버섯을 심고 그림자 사기꾼으로 빼앗은 아군의 능력치를 보태세요. 낚아채기!는 함정을 미리 심어 둔 뒤 쓰면 상대에게 강제로 카드를 뽑혀 함정을 터뜨리기 좋습니다.",
      ],
      [
        "모험 중 선택",
        "함정을 심는 효과와 함께 상대가 카드를 뽑게 만드는 능력이나 카드를 우선 고르세요.",
      ],
    ],
    growth: [
      [
        "2성 헤헤헤",
        "시작 마나가 1 늘어나고 빼앗은 카드를 쓰거나 빼앗은 아군이 적 넥서스를 타격할 때마다 적 덱에 독버섯 3장을 설치합니다. 훔쳐 온 카드를 활용하는 것만으로 함정이 계속 불어납니다.",
      ],
      [
        "3성 그것도 내가 가져가지",
        "함정으로 얻는 일회용 복사본의 비용 감소량이 1성의 2 고정에서 해당 카드에 걸린 함정 수의 2배로 늘어납니다. 함정이 여러 개 겹친 카드는 사실상 무료로 쓸 수 있어 전개 속도가 크게 빨라집니다.",
      ],
    ],
    builds: [
      {
        title: "말썽꾼의 플룻 / 마법공학 소총",
        condition: "유물 슬롯 3개",
        slots: ["R0136", "R0107", "R0121"],
        rune: { id: "P0860", required: true },
        tip: "말썽꾼의 플룻과 마법공학 소총으로 적 덱 위쪽에 독버섯과 섬광탄 함정을 겹쳐 쌓으세요. 상대가 함정 카드를 뽑을 때 3성 효과로 일회용 복사본을 아주 싸게 확보하고 무해한 허수아비의 공포 선사로 압박을 이어 가기 좋습니다.",
      },
      {
        title: "말썽꾼의 플룻 / 무해한 허수아비",
        condition: "유물 슬롯 3개",
        slots: ["R0136", "R0121", "R0123"],
        rune: { id: "P0860", required: true },
        tip: "말썽꾼의 플룻으로 독버섯을 심고 무해한 허수아비로 상대 덱을 빠르게 깎으세요. 이글거리는 광휘가 강화한 저비용 주문과 상대에게서 훔쳐 온 복사본 유닛을 전장에 더해 공세를 이어 가면 됩니다.",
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
