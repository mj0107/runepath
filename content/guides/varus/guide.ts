import { edition } from "../edition";
import wiki from "@/content/sources/wiki/varus.json";
import relicGuide from "@/content/sources/runeterra-relics/varus.json";
import regional from "@/content/sources/dcinside/680514.json";

export default edition(
  {
    revision: { version: "1.0.0", patch: "7.12", reviewedAt: "2026-12-17" },
    overview: {
      headline: "강화 주문 한 장으로 두 명을 키우세요",
      intro:
        "바루스를 최강 아군으로 유지하고 옆 아군에게 강화 주문을 걸어 활을 키우세요.",
      win: "아군을 일곱 번 이상 대상으로 지정하면 바루스가 레벨 업합니다. 레벨 업하면 압도를 얻고 다르킨의 활 효과가 두 번 발동해 단번에 큰 피해를 줄 수 있습니다.",
    },
    tactics: [
      [
        "첫 손패",
        "베푸는 자와 루나리 광신도를 남겨 초반 유닛을 세우면서 대상 지정 횟수를 채울 보석을 확보하세요. 중대한 선택은 장비를 장착하면 비용이 1로 줄어들어 즉발 강화로 활용하기 좋습니다.",
      ],
      [
        "운영 주의점",
        "단일 대상 주문을 쓰기 전에 복사 효과를 받을 최강 아군이 누구인지 먼저 확인하세요.",
      ],
    ],
    growth: [
      [
        "2성 타락의 선물",
        "시작 마나가 1 늘어나고 매 라운드 시작마다 덱에 있는 주문의 비용이 1 줄어든 일회용 복사본을 손에 얻습니다. 바루스 소환 전부터 주문을 꾸준히 굴려 대상 지정 횟수를 쌓기 좋습니다.",
      ],
      [
        "3성 역병의 축복 II",
        "1성에서는 라운드마다 첫 단일 대상 주문만 최강 아군에게 복사되지만 3성에서는 횟수 제한이 사라집니다. 강화 주문을 여러 장 연달아 써도 모두 복사되어 바루스 레벨 업과 공격력 누적이 훨씬 빨라집니다.",
      ],
    ],
    builds: [
      {
        title: "숨겨진 고서 / 비밀 기술",
        condition: "유물 슬롯 3개",
        slots: ["R0113", "R0085", "R0037"],
        tip: "숨겨진 고서로 채운 주문 마나로 작은 강화를 먼저 걸고 용맹의 찬가가 만든 배가된 용기를 이어 쓰세요. 비밀 기술과 3성 복사 효과가 겹치면서 바루스의 공격력이 크게 뛰어오릅니다.",
      },
      {
        title: "용맹의 찬가 / 사라진 양피지",
        condition: "유물 슬롯 3개",
        slots: ["R0037", "R0015", "R0001"],
        tip: "사라진 양피지로 채운 주문 마나로 용맹의 찬가가 만든 배가된 용기를 바로 써서 바루스 공격력을 키우세요. 첫 공격으로 레벨 업하면 크라운가드 유산의 결집이 발동해 한 번 더 공격하며 마무리할 수 있습니다.",
      },
    ],
  },
  {
    wiki,
    relicGuide,
    regional,
    cardSet: {
      title: "Data Dragon 카드",
      url: "https://dd.b.pvp.net/7_12_0/set6cde/ko_kr/data/set6cde-ko_kr.json",
    },
  },
);
