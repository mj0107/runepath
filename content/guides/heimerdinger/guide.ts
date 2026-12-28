import { zoePost, zoeSource } from "@/content/adventures/zoe-source";
import { edition } from "../edition";
import powerGlossary from "@/content/glossary/powers.generated.json";
import type { PowerPick } from "../types";
import { sources } from "@/content/sources";
import wiki from "@/content/sources/wiki/heimerdinger.json";
import relicGuide from "@/content/sources/runeterra-relics/heimerdinger.json";
import regional from "@/content/sources/dcinside/652163.json";

const powersById = powerGlossary as Record<
  string,
  { name: string; effect: string; rarity: string }
>;

function pickPower(id: string, note: string, core?: boolean): PowerPick {
  const { name, effect, rarity } = powersById[id];
  return { id, name, effect, rarity: rarity as PowerPick["rarity"], note, ...(core ? { core } : {}) };
}

export default edition(
  {
    revision: { version: "1.2.4", patch: "7.12", reviewedAt: "2026-12-28" },
    overview: {
      headline: "포탑을 놓을 자리를 비우세요",
      intro:
        "하이머딩거를 소환한 뒤 주문에 마나를 써 포탑을 계속 만들어 내세요. 업그레이드가 쌓인 공학 유닛으로 전장을 장악하면 됩니다.",
      win: "하이머딩거가 전장에 있는 상태에서 아군 공학 유닛을 공격력 총합 12 이상 소환하면 레벨 업합니다. 레벨 업 뒤에는 주문으로 생성하는 0비용 포탑마다 +1|+1이 붙어 전장 화력이 한층 강해집니다.",
    },
    tactics: [
      [
        "첫 손패",
        "초반 전장을 채울 Mk1: 렌치봇과 비용 3 이하 주문을 시현해 주는 패류학자를 우선 남기세요. 집중 주문 끝내주는 고물 장치도 초반 방어와 6마나 주문 조건을 채우는 데 유용합니다. 남은 마나를 한 번에 써서 큰 공학 유닛을 뽑을 수 있습니다.",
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
        condition: "6성 추천 / 유물 슬롯 3개",
        stage: { star: 6, reason: "게임 시작부터 공학 유닛이 전장에 나옵니다. 그림자의 사도로 하이머딩거의 비용을 줄일 때 이 유닛도 포함됩니다." },
        priority: "general",
        additionalSources: [zoePost(682887), zoePost(677810)],
        adventures: ["zoe"],
        zoeEvidence: "guides",
        zoeTip: "작은 아군을 먼저 내 하이머딩거의 비용을 줄이세요. 매 라운드 받는 혜성 낙하로 위험한 챔피언을 소멸시키고 생성된 포탑으로 포로를 막으세요.",
        slots: ["R0118", "R0060", "R0046"],
        tip: "그림자의 사도로 작은 아군을 희생해 하이머딩거의 소환 비용을 줄이세요. 방위 예산으로 아군 넥서스에 강인함을 챙긴 뒤 남은 마나로 신비로운 유성의 혜성 낙하를 써서 첫 포탑을 뽑으면 됩니다.",
      },
      {
        title: "화학공학 복제기 / 신비로운 유성",
        condition: "유물 슬롯 3개",
        priority: "accessible",
        slots: ["R0048", "R0046", "R0045"],
        tip: "마나 보석 6개 이후 화학공학 복제기로 신비로운 유성의 혜성 낙하 같은 주문을 복제해 포탑을 둘씩 만드세요. 타락한 별 조각으로 오른쪽 포탑을 흡수하면 하이머딩거의 능력치와 다음 포탑 소환 자리를 함께 챙길 수 있습니다.",
      },
      {
        title: "스웨인의 까마귀 군대 / 천벌자리의 보물",
        condition: "5성 이전 / 유물 슬롯 3개",
        stage: { star: 5, before: true, reason: "시작 마나가 부족해도 천벌자리의 보물 두 개로 하이머딩거의 비용을 4 줄일 수 있습니다." },
        priority: "accessible",
        slots: ["R0104", "R0012", "R0012"],
        tip: "스웨인의 까마귀 군대가 게임 시작 시 적 넥서스의 체력을 흡수해 약탈이 발동합니다. 첫 라운드에 하이머딩거를 낸 뒤 저비용 주문으로 포탑을 만드세요.",
      },
      {
        title: "내면의 야수 / 그림자의 사도 / 사기 주사위",
        adventures: ["zoe"],
        condition: "10성 조이 모험",
        priority: "adventure",
        slots: ["R0080", "R0060", "R0115"],
        communitySources: [zoeSource(3, 6, 266)],
        tip: "사기 주사위로 마나 능력을 찾고 작은 아군을 희생해 하이머딩거를 일찍 낸 뒤, 6마나 이상 주문으로 키운 포탑과 압도로 포로를 밟으세요.",
      },
    ],
    powers: [
      pickPower(
        "P0074",
        "매 턴 처음 쓰는 주문이나 하이머딩거를 복사해 포탑 생성 속도와 전장 압박을 크게 높입니다.",
        true,
      ),
      pickPower(
        "P0111",
        "라운드마다 주문 마나를 회복해 6마나 이상 주문 조건과 포탑 생성을 꾸준히 이어 갈 수 있습니다.",
        true,
      ),
      pickPower(
        "P0113",
        "주문 비용을 줄여 한 라운드에 여러 주문을 돌리며 공학 유닛을 빠르게 전개할 수 있습니다.",
        true,
      ),
      pickPower(
        "P0114",
        "집중 주문을 두 번 써서 같은 비용으로 더 많은 포탑과 업그레이드를 챙길 수 있습니다.",
      ),
      pickPower(
        "P0116",
        "소환하는 포탑마다 무작위 키워드가 붙어 업그레이드 중첩 전까지 버티기 쉬워집니다.",
      ),
    ],
    powersNote:
      "주문 비용을 줄이는 능력을 집을 때는 1성·3성 업그레이드가 주문에 실제로 쓴 마나 6 기준이라는 점을 기억하세요. 포탑이 전장을 가득 채우기 쉬우므로 소환 공간을 먼저 확인하고 주문을 써야 합니다.",
    powerRefs: [sources.riotPowers],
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
