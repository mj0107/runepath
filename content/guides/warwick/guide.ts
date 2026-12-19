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
        "광역 피해로 타격 횟수를 빠르게 채우고 체력이 깎인 적부터 워윅으로 정리하세요.",
      win: "이 게임에서 피해를 12번 이상 입히면 워윅이 레벨 업합니다. 레벨 업하면 선제공격을 얻고 매 라운드 종료마다 피해를 입은 무작위 적을 자동으로 타격합니다.",
    },
    tactics: [
      [
        "첫 손패",
        "화학공학 바늘코와 파괴단 신참을 우선 남겨 초반 공격마다 피해 횟수를 안정적으로 누적하세요. 신난다!는 비용이 3이고 카드 1장을 버려야 해 초반부터 굳이 남길 필요는 없습니다.",
      ],
      [
        "운영 주의점",
        "적이 하나뿐일 때 광역 피해 주문을 쓰면 피해 횟수가 적게 쌓여 아군 강화 시점이 늦어집니다.",
      ],
    ],
    growth: [
      [
        "2성 원시의 포효",
        "시작 마나가 1 늘어나 초반부터 워윅과 저비용 유닛을 함께 전개하기 쉽습니다. 매 라운드 시작마다 피의 사냥을 얻거나 이미 들고 있으면 비용이 1 줄어들어 피해 횟수를 꾸준히 보탤 수 있습니다.",
      ],
      [
        "3성 영원한 굶주림 II",
        "아군이 +1|+0을 얻는 기준이 1성의 피해 7번에서 3성의 피해 5번으로 줄어듭니다. 작은 피해를 여러 번 주는 덱 특성상 아군 공격력이 오르는 속도가 눈에 띄게 빨라집니다.",
      ],
    ],
    builds: [
      {
        title: "잔인한 실험 / 천상의 지팡이",
        condition: "6성 / 유물 슬롯 3개",
        slots: ["R0122", "R0153", "R0060"],
        tip: "잔인한 실험과 그림자의 사도의 소환 피해로 피해 횟수를 빠르게 채워 아군 공격력을 키우세요. 6성 처치 회복으로 워윅의 체력이 회복되면 천상의 지팡이의 결집이 발동해 추가 공격까지 이어 갈 수 있습니다.",
      },
      {
        title: "사악한 수확 / 서큐버스의 낙인",
        condition: "유물 슬롯 3개",
        slots: ["R0090", "R0053", "R0122"],
        tip: "사악한 수확의 전체 3피해와 잔인한 실험으로 피해 횟수를 몰아 쌓고 체력이 낮은 적부터 정리하세요. 서큐버스의 낙인으로 만든 껍데기와 압도 아군을 보태면 워윅의 공격이 훨씬 강해집니다.",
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
