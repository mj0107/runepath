import { edition } from "../edition";
import wiki from "@/content/sources/wiki/caitlyn.json";
import relicGuide from "@/content/sources/runeterra-relics/caitlyn.json";
import regional from "@/content/sources/dcinside/680510.json";

export default edition(
  {
    revision: { version: "1.0.0", patch: "7.12", reviewedAt: "2026-12-17" },
    overview: {
      headline: "상대가 카드를 뽑기 전에 섬광탄 함정을 심으세요",
      intro:
        "케이틀린의 타격과 아군 전개로 섬광탄 함정을 꾸준히 심고 상대가 카드를 뽑을 때 적 유닛을 정리합니다.",
      win: "함정 다섯 개 이상을 발동시키면 케이틀린이 레벨 업합니다. 레벨 업하면 타격할 때 섬광탄 함정을 네 개 심고 그 라운드에 발동한 함정 수만큼 적 넥서스에 피해를 줍니다.",
    },
    tactics: [
      [
        "첫 손패",
        "주문을 쓸 때마다 함정을 추가하는 섬광탄 장사꾼과 포착 불가로 안전하게 함정을 심는 잠복 집행관을 우선 남기세요. 고급 정보는 함정 둘을 깔면서 카드도 한 장 뽑아 주므로 2라운드부터 손패를 순환하기 좋습니다.",
      ],
      [
        "운영 주의점",
        "적 전장이 비어 있을 때 섬광탄 함정이 터지면 피해가 빗나갑니다. 상대를 강제로 뽑게 하는 카드는 적이 유닛을 꺼낸 뒤에 쓰세요.",
      ],
    ],
    growth: [
      [
        "2성 수사 진행",
        "시작 마나가 1 늘고 아군이 소환되거나 공격할 때마다 적 덱 위쪽 8장에 섬광탄 함정 하나가 깔립니다. 첫 라운드부터 2비용 유닛을 내며 함정을 꾸준히 누적할 수 있어 케이틀린의 레벨 업이 한결 수월해집니다.",
      ],
      [
        "3성 함정 발동 II",
        "함정의 피해 배율이 1성의 두 배에서 세 배로 오릅니다. 섬광탄 함정 한 번에 들어가는 피해가 3으로 뛰어 중반 체력이 높은 적 유닛도 쉽게 끊어 낼 수 있습니다.",
      ],
    ],
    builds: [
      {
        title: "마법공학 소총 / 무해한 허수아비",
        condition: "유물 슬롯 3개",
        slots: ["R0107", "R0121", "R0113"],
        tip: "마법공학 소총으로 게임 시작부터 함정을 깔고 빗나간 함정도 다시 심어 낭비를 줄이세요. 숨겨진 고서로 주문 마나를 확보한 뒤 무해한 허수아비의 공포 선사로 적 덱을 깎아 함정 발동을 앞당기면 좋습니다.",
      },
      {
        title: "대장군의 대책 / 추적자의 검",
        condition: "유물 슬롯 3개",
        slots: ["R0020", "R0040", "R0007"],
        tip: "추적자의 검의 소환 타격으로 케이틀린을 내자마자 섬광탄 함정을 심으세요. 대장군의 대책이 매 라운드 주는 챔피언 주문과 수호 천사의 부활로 타격 횟수를 계속 늘릴 수 있습니다.",
      },
    ],
  },
  {
    wiki,
    relicGuide,
    regional,
    cardSet: {
      title: "Data Dragon 카드",
      url: "https://dd.b.pvp.net/7_12_0/set5/ko_kr/data/set5-ko_kr.json",
    },
  },
);
