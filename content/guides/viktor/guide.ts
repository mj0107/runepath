import { edition } from "../edition";
import wiki from "@/content/sources/wiki/viktor.json";
import relicGuide from "@/content/sources/runeterra-relics/viktor.json";
import regional from "@/content/sources/dcinside/680510.json";

export default edition(
  {
    revision: { version: "1.0.0", patch: "7.12", reviewedAt: "2026-12-17" },
    overview: {
      headline: "생성된 카드는 증강 아군 뒤에 쓰세요",
      intro:
        "증강 유닛을 여럿 전개하고 비용이 낮은 생성 카드로 아군 능력치를 키우세요.",
      win: "생성된 카드를 7장 이상 사용하면 빅토르가 레벨 업합니다. 레벨 업하면 생성된 카드의 비용이 1 줄어들어 한 라운드에 더 많은 카드를 쏟아낼 수 있습니다.",
    },
    tactics: [
      [
        "첫 손패",
        "탄도 로봇을 우선 남겨 매 라운드 발화를 생성하고 제작소장으로 초반 교전과 주문 마나 회복을 챙기세요. 반복 개선은 아군 추종자의 강화 복사본을 손에 만들어 증강 발동과 레벨 업 조건을 함께 채우기 좋습니다.",
      ],
      [
        "운영 주의점",
        "마공학 핵 업그레이드를 쓰기 전에 이번 라운드에 먼저 낼 증강 유닛이 있는지 확인하세요.",
      ],
    ],
    growth: [
      [
        "2성 기계들의 행진",
        "시작 마나가 1 늘어나고 생성된 유닛을 소환하면 자동으로 증강 효과를 얻습니다. 반복 개선이나 보상으로 얻은 생성 유닛까지 모두 증강을 받아 전장의 아군들이 함께 강해집니다.",
      ],
      [
        "3성 기술적 도약 II",
        "1성의 증강 아군 +1|+1 보너스에 더해 증강이 발동할 때마다 체력도 +0|+1 추가로 오릅니다. 공격력과 체력이 함께 늘어나 전투 교환에서 아군이 오래 살아남습니다.",
      ],
    ],
    builds: [
      {
        title: "메아리치는 영혼 / 완성형 마공학 핵",
        condition: "6성 / 유물 슬롯 3개",
        slots: ["R0061", "R0125", "R0037"],
        tip: "메아리치는 영혼과 완성형 마공학 핵으로 생성 카드를 쏟아내 증강 능력치를 빠르게 키우세요. 공격력이 충분히 쌓이면 용맹의 찬가가 만든 배가된 용기로 두 배를 올려 마무리할 수 있습니다.",
      },
      {
        title: "완성형 마공학 핵 / 화학공학 복제기",
        condition: "4성 / 유물 슬롯 3개",
        slots: ["R0125", "R0048", "R0065"],
        tip: "적 넥서스에 먼저 피해를 입혀 장전된 화약의 약탈 비용 감소로 빅토르를 싸게 소환하세요. 마나 보석이 6개 이상 모이면 화학공학 복제기로 완성형 마공학 핵이 만든 마공학 핵 업그레이드를 두 번씩 쓸 수 있습니다.",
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
