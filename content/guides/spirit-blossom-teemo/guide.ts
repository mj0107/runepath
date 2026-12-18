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
        "함정이 터지면 할인된 복사본을 얻습니다. 쓸 수 있는 일회용 카드부터 처리하세요.",
      win: "레벨 업 조건 / 상대가 함정에 걸린 카드 5장을 뽑아야 합니다.",
    },
    tactics: [
      [
        "첫 손패",
        "초반 후보는 그림자 사기꾼 / 버섯 강아지 / 낚아채기!입니다. 선공이면 먼저 낼 유닛을, 후공이면 첫 공격을 막을 수단을 남기세요.",
      ],
      [
        "모험 중 선택",
        "함정을 심은 다음 상대가 카드를 뽑게 하는 효과를 고르세요.",
      ],
    ],
    growth: [
      [
        "첫 목표 / 2성 헤헤헤",
        "시작 마나가 늘면 그림자 사기꾼 등 초반 카드를 더 일찍 쓸 수 있습니다.",
      ],
      [
        "3성 / 그것도 내가 가져가지",
        "강화되는 효과 / 함정이 발동하면 함정에 걸린 카드와 똑같은 일회용 복사본을 손에 생성하고 함정에 걸린 수의 2배만큼 비용을 감소시킵니다.",
      ],
    ],
    builds: [
      {
        title: "말썽꾼의 플룻 / 마법공학 소총",
        condition: "유물 슬롯 3개",
        slots: ["R0136", "R0107", "R0121"],
        rune: { id: "P0860", required: true },
        tip: "말썽꾼의 플룻과 마법공학 소총으로 적 덱에 독버섯·섬광탄 함정을 겹쳐 쌓으면, 상대가 뽑을 때 3성 효과로 일회용 복사본을 아주 싸게 대량 확보할 수 있습니다.",
      },
      {
        title: "말썽꾼의 플룻 / 무해한 허수아비",
        condition: "유물 슬롯 3개",
        slots: ["R0136", "R0121", "R0123"],
        rune: { id: "P0860", required: true },
        tip: "이글거리는 광휘 저비용 주문과 상대 덱에서 훔쳐 온 복사본 유닛까지 전열에 더해 공세를 이어 가세요.",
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
