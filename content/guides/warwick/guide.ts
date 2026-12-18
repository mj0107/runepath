import { edition } from "../edition";
import wiki from "@/content/sources/wiki/warwick.json";
import relicGuide from "@/content/sources/runeterra-relics/warwick.json";
import regional from "@/content/sources/dcinside/680510.json";

export default edition(
  {
    revision: { version: "1.0.0", patch: "7.12", reviewedAt: "2026-12-17" },
    overview: {
      headline: "작은 피해를 여러 번 주세요",
      intro:
        "광역 피해로 횟수를 빠르게 채우고 약해진 적부터 워윅으로 정리하세요.",
      win: "레벨 업 조건 / 이 게임에서 피해를 12번 이상 입혀야 합니다.",
    },
    tactics: [
      [
        "첫 손패",
        "초반 후보는 화학공학 바늘코 / 파괴단 신참 / 신난다!입니다. 선공이면 먼저 낼 유닛을, 후공이면 첫 공격을 막을 수단을 남기세요.",
      ],
      [
        "모험 중 선택",
        "적이 하나뿐일 때 광역 주문을 쓰면 강화 시점이 늦어집니다.",
      ],
    ],
    growth: [
      [
        "첫 목표 / 2성 원시의 포효",
        "시작 마나가 늘면 화학공학 바늘코 등 초반 카드를 더 일찍 쓸 수 있습니다.",
      ],
      [
        "3성 / 영원한 굶주림 II",
        "강화되는 효과 / 이 게임에서 피해를 5번 입힐 때마다 아군이 +1|+0을 얻습니다.",
      ],
    ],
    builds: [
      {
        title: "잔인한 실험 / 천상의 지팡이",
        condition: "6성 / 유물 슬롯 3개",
        slots: ["R0122", "R0153", "R0060"],
        tip: "잔인한 실험과 그림자의 사도 소환 피해로 3성 피해 스택을 빠르게 쌓으면서, 워윅이 체력을 회복할 때 천상의 지팡이 결집으로 추가 공격까지 노리세요.",
      },
      {
        title: "사악한 수확 / 서큐버스의 낙인",
        condition: "유물 슬롯 3개",
        slots: ["R0090", "R0053", "R0122"],
        tip: "사악한 수확 전체 3피해와 잔인한 실험으로 피해 스택을 쌓고 약한 적을 먼저 정리해, 워윅과 압도 아군의 공격을 집중하세요.",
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
