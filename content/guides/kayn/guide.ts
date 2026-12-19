import { edition } from "../edition";
import wiki from "@/content/sources/wiki/kayn.json";
import relicGuide from "@/content/sources/runeterra-relics/kayn.json";
import regional from "@/content/sources/dcinside/680514.json";

export default edition(
  {
    revision: { version: "1.0.0", patch: "7.12", reviewedAt: "2026-12-17" },
    overview: {
      headline: "처치할 수 있는 적부터 타격하세요",
      intro:
        "케인으로 두 번 타격해 변신한 뒤 체력이 부족하면 라아스트를 고르세요. 적 넥서스를 바로 노릴 상황이면 그림자 암살자가 잘 맞습니다.",
      win: "케인이 두 번 타격하면 레벨 업하면서 손으로 귀환합니다. 이후 상황에 맞춰 라아스트나 그림자 암살자로 변신해 다시 낼 수 있습니다.",
    },
    tactics: [
      [
        "첫 손패",
        "초반 전장에 세울 1비용 전설을 쫓는 자와 압도를 지닌 2비용 놀란 쿵쿵이를 우선 남기세요. 아군에게 장비를 끼우면 비용이 1 줄어드는 즉발 주문 중대한 선택도 교전 승리를 챙기는 데 좋습니다.",
      ],
      [
        "운영 주의점",
        "적의 보호막을 먼저 벗긴 뒤 타격해야 처치 효과를 받아 다음 교전을 유리하게 이어 갈 수 있습니다.",
      ],
    ],
    growth: [
      [
        "2성 적합한 주인",
        "시작 마나가 1 늘어 5비용 케인과 초반 유닛 전개가 한 라운드 빨라집니다. 게임 시작 시 비용이 2 줄어든 무작위 다르킨 장비가 손에 들어와 첫 라운드부터 아군을 강하게 무장시키고 중대한 선택의 비용 감소 조건까지 바로 채울 수 있습니다.",
      ],
      [
        "3성 정수 수확 II",
        "아군이 다른 유닛을 처치할 때 얻는 강화가 +1|+1에서 +2|+2로 두 배가 되고 체력 회복도 2에서 전부 회복으로 바뀝니다. 교전에서 이길 때마다 아군이 멀쩡한 체력으로 더 크게 자라 전장 유지력이 눈에 띄게 강해집니다.",
      ],
    ],
    builds: [
      {
        title: "다르킨의 검 / 별벼림 건틀릿",
        condition: "유물 슬롯 3개",
        slots: ["R0147", "R0082", "R0040"],
        tip: "별벼림 건틀릿의 시작 마나로 케인을 일찍 소환하세요. 다르킨의 검과 추적자의 검의 소환 타격에 첫 공격까지 이어지면 바로 두 번 타격을 채워 빠르게 변신할 수 있습니다.",
      },
      {
        title: "추적자의 검 / 추적자의 검",
        condition: "유물 슬롯 3개",
        slots: ["R0040", "R0040", "R0020"],
        tip: "상대 전장에 적이 둘 이상 있을 때 케인을 내면 추적자의 검 두 개가 소환 즉시 두 번 타격해 바로 레벨 업과 변신으로 이어집니다. 대장군의 대책으로 얻는 챔피언 주문으로 이후 교전에서도 타격 기회를 꾸준히 만들 수 있습니다.",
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
