import { zoePost, zoeSource } from "@/content/adventures/zoe-source";
import { edition } from "../edition";
import powerGlossary from "@/content/glossary/powers.generated.json";
import { sources } from "@/content/sources";
import type { PowerPick } from "../types";
import wiki from "@/content/sources/wiki/azir.json";
import relicGuide from "@/content/sources/runeterra-relics/azir.json";

const powerMap = powerGlossary as Record<
  string,
  { name: string; effect: string; rarity: string }
>;

const pickPower = (id: string, note: string, core = false): PowerPick => {
  const { name, effect, rarity } = powerMap[id];
  return {
    id,
    name,
    effect,
    rarity: rarity as PowerPick["rarity"],
    note,
    ...(core && { core }),
  };
};

export default edition(
  {
    revision: { version: "1.2.6", patch: "7.12", reviewedAt: "2026-12-28" },
    overview: {
      headline: "모래 병사가 나올 자리를 남기세요",
      intro:
        "명소와 저비용 유닛으로 소환 횟수를 쌓고 여러 번 공격해 모래 병사를 계속 불러냅니다.",
      win: "아군이나 명소를 열둘 이상 소환하면 아지르가 레벨 업합니다. 이후 태양 원판 복원까지 마치면 3레벨로 올라 황제의 덱을 받고 공격할 때마다 모래바위 돌격병을 소환합니다.",
    },
    tactics: [
      [
        "첫 손패",
        "한 장으로 유닛 둘을 소환하는 1비용 모래 언덕 파수꾼과 파도치는 사막을 함께 까는 바위타기 명수를 우선 남기세요. 모래늪은 공격력이 높은 적이나 까다로운 키워드를 막아 주므로 상대 공세가 거셀 때 들고 가면 든든합니다.",
      ],
      [
        "운영 주의점",
        "매몰된 태양 원판이 전장 한 칸을 차지하므로 추종자로 남은 칸을 가득 채우지 마세요. 아지르의 공격 효과로 나올 모래 병사 자리를 한 칸 비워 둬야 공격력이 낭비되지 않습니다.",
      ],
    ],
    growth: [
      [
        "2성 황제의 맹공",
        "시작 마나가 1 늘고 매 라운드 두 번째 유닛을 소환할 때마다 모든 아군이 +1|+1을 얻습니다. 모래 언덕 파수꾼처럼 한 번에 둘을 소환하는 카드나 공격 시 나오는 모래 병사만으로도 조건을 쉽게 채울 수 있습니다.",
      ],
      [
        "3성 사막의 영광 II",
        "1성에서는 유닛을 소환할 때만 태양 원판이 진행되지만 3성에서는 명소 소환도 함께 반영됩니다. 태양 원판 복원에 성공하면 마나까지 전부 회복해 같은 라운드에 황제의 덱 카드를 곧바로 몰아칠 수 있습니다.",
      ],
    ],
    builds: [
      {
        adventures: ["zoe"],
        zoeEvidence: "guides",
        zoeTip: "아지르를 손에서 내면 능력치가 두 배인 2레벨 챔피언 다섯 장을 덱에 섞고 그중 한 장을 뽑습니다. 아지르를 살려 두고 비용이 줄어든 챔피언과 모래 병사로 포로를 밀어내세요.",
        title: "수호자의 서약 / 별 보석",
        condition: "6성 추천 / 유물 슬롯 3개",
        stage: { star: 6, reason: "수호자의 서약으로 덱에 넣은 챔피언을 별 보석 두 개로 저렴하게 내세요. 6성 능력으로 게임을 시작할 때 덱에 들어오는 챔피언도 비용이 줄어듭니다." },
        priority: "general",
        additionalSources: [zoeSource(5, 6, 121, 125), zoePost(682887), { title: "YouTube", url: "https://www.youtube.com/watch?v=xojfjYR6MvQ" }],
        slots: ["R0064", "R0043", "R0043"],
        tip: "수호자의 서약으로 덱에 섞은 2레벨 챔피언을 별 보석 두 개의 비용 감소로 저렴하게 전개하세요. 아지르를 전장에 살려 두면 비용 감소와 +2|+2 강화가 그대로 유지됩니다.",
      },
      {
        title: "그림자의 사도 / 서큐버스의 낙인",
        condition: "6성 추천 / 유물 슬롯 3개",
        priority: "general",
        slots: ["R0060", "R0053", "R0001"],
        tip: "그림자의 사도로 아지르를 저렴하게 소환하면 아군에게 피해를 주며 서큐버스의 낙인으로 껍데기 소환 횟수까지 보탤 수 있습니다. 첫 공격에서 레벨 업하면 크라운가드 유산으로 결집해 모래 병사를 한 번 더 불러내세요.",
      },
      {
        title: "타락한 별 조각 / 죽음의 항거 / 내면의 야수",
        condition: "6성 이전 / 유물 슬롯 3개",
        stage: { star: 6, before: true, reason: "황제의 덱을 뽑기 전까지는 타락한 별 조각으로 모래 병사를 흡수해 아지르를 키우세요." },
        priority: "accessible",
        slots: ["R0045", "R0059", "R0080"],
        tip: "소환한 모래 병사가 아지르의 지원을 받도록 공격 순서를 정하세요. 죽음의 항거로 공격 중인 아지르를 지키고 내면의 야수의 압도로 넥서스에 피해를 줄 수 있습니다.",
      },
    ],
    powers: [
      pickPower(
        "P0112",
        "매 라운드 공격할 수 있어 모래 병사 소환 횟수가 빠르게 쌓이고 레벨 업과 태양 원판 복원이 앞당겨집니다.",
        true,
      ),
      pickPower(
        "P0075",
        "마나 보석이 매 라운드 늘어 아지르 전개와 저비용 유닛·명소 연계를 한 박자 빠르게 밀어붙일 수 있습니다.",
        true,
      ),
      pickPower(
        "P0384",
        "라운드마다 첫 명소 카드의 마나를 돌려받아 3성 태양 원판 진행과 전장 전개를 부담 없이 동시에 이어 갈 수 있습니다.",
        true,
      ),
      pickPower(
        "P0891",
        "하루살이인 모래 병사가 받는 능력치 증가가 두 배가 되어 2성 황제의 맹공 효율이 크게 올라갑니다.",
      ),
      pickPower(
        "P1036",
        "공격할 때마다 어디에 있든 하루살이 아군의 공격력이 영구히 올라 모래 병사 하나하나의 압박력이 누적됩니다.",
      ),
      pickPower(
        "P1035",
        "하루살이 아군이 여럿 함께 공격할 때 즉시 공격력이 더해져 짧은 타이밍에도 큰 피해를 낼 수 있습니다.",
      ),
      pickPower(
        "P0111",
        "매 라운드 주문 마나가 차올라 모래늪 같은 대응 주문을 쓰면서도 유닛과 명소에 마나를 아낌없이 쓸 수 있습니다.",
      ),
    ],
    tooltipPowers: [
      { id: "P0109", ...powerGlossary.P0109 },
      { id: "P0100", ...powerGlossary.P0100 },
    ],
    powersNote:
      "매몰된 태양 원판이 전장 한 칸을 차지하므로 포로나 유닛을 계속 자동 소환하는 능력(예: 작은 친구들, 선봉대 감시병)을 겹쳐 고르면 전장이 꽉 차서 아지르가 소환할 모래 병사 자리가 막힙니다.",
    powerRefs: [sources.riotPowers],
  },
  {
    wiki,
    relicGuide,
    cardSet: {
      title: "Data Dragon 카드",
      url: "https://dd.b.pvp.net/7_12_0/set4/ko_kr/data/set4-ko_kr.json",
    },
  },
);
