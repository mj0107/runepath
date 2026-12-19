import { edition } from "../edition";
import wiki from "@/content/sources/wiki/heimerdinger.json";
import relicGuide from "@/content/sources/runeterra-relics/heimerdinger.json";
import regional from "@/content/sources/dcinside/652163.json";

export default edition(
  {
    revision: { version: "1.0.0", patch: "7.12", reviewedAt: "2026-12-17" },
    overview: {
      headline: "포탑을 놓을 자리를 비우세요",
      intro:
        "하이머딩거를 소환한 뒤 주문에 마나를 써 포탑을 계속 만들어 내세요. 업그레이드가 쌓인 공학 유닛으로 전장을 장악하면 됩니다.",
      win: "하이머딩거가 전장에 있는 상태에서 공격력 총합 12 이상만큼 아군 공학 유닛을 소환하면 레벨 업합니다. 레벨 업 뒤에는 주문으로 생성하는 0비용 포탑마다 +1|+1이 붙어 전장 화력이 한층 강해집니다.",
    },
    tactics: [
      [
        "첫 손패",
        "초반 전장을 채울 Mk1: 렌치봇과 비용 3 이하 주문을 시현해 주는 패류학자를 우선 남기세요. 남은 마나를 한 번에 써서 큰 공학 유닛을 뽑을 수 있는 집중 주문 끝내주는 고물 장치도 초반 방어와 6마나 주문 조건을 채우는 데 유용합니다.",
      ],
      [
        "운영 주의점",
        "비싼 주문을 쓰기 전에 손패와 전장 공간을 모두 확인하세요.",
      ],
    ],
    growth: [
      [
        "2성 진보를 향해",
        "시작 마나가 1 늘고 유닛을 소환할 때마다 주문 마나가 1씩 회복됩니다. 초반 유닛을 전개하면서도 6마나 이상 주문을 쓸 마나가 자연스럽게 쌓여 1성 능력을 훨씬 자주 발동할 수 있습니다.",
      ],
      [
        "3성 과학!!! II",
        "주문에 6마나 이상을 쓸 때 아군 공학 유닛이 받는 업그레이드가 기본 목록에서 향상된 업그레이드 목록으로 바뀝니다. 같은 마나를 써도 더 강한 키워드와 능력치가 붙어 중후반 전투력이 크게 올라갑니다.",
      ],
    ],
    builds: [
      {
        title: "방위 예산 / 그림자의 사도",
        condition: "6성 / 유물 슬롯 3개",
        slots: ["R0118", "R0060", "R0046"],
        tip: "그림자의 사도로 작은 아군을 희생해 하이머딩거의 소환 비용을 줄이세요. 방위 예산으로 아군 넥서스에 강인함을 확보한 뒤 남은 마나로 신비로운 유성의 혜성 낙하를 써서 첫 포탑을 뽑으면 됩니다.",
      },
      {
        title: "화학공학 복제기 / 신비로운 유성",
        condition: "유물 슬롯 3개",
        slots: ["R0048", "R0046", "R0045"],
        tip: "마나 보석 6개 이후 화학공학 복제기로 신비로운 유성의 혜성 낙하 같은 주문을 복제해 포탑을 둘씩 만드세요. 타락한 별 조각으로 오른쪽 포탑을 흡수하면 하이머딩거의 능력치와 다음 포탑 소환 자리를 함께 챙길 수 있습니다.",
      },
    ],
  },
  {
    wiki,
    relicGuide,
    regional,
    cardSet: {
      title: "Data Dragon 카드",
      url: "https://dd.b.pvp.net/7_12_0/set1/ko_kr/data/set1-ko_kr.json",
    },
  },
);
