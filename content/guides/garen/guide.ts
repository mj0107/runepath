import { zoePost, zoeSource } from "@/content/adventures/zoe-source";
import { edition } from "../edition";
import powerGlossary from "@/content/glossary/powers.generated.json";
import type { PowerPick } from "../types";
import { sources } from "@/content/sources";
import wiki from "@/content/sources/wiki/garen.json";
import relicGuide from "@/content/sources/runeterra-relics/garen.json";
import regional from "@/content/sources/dcinside/652160.json";

const glossary = powerGlossary as Record<
  string,
  { name: string; effect: string; rarity: string }
>;

function pickPower(id: string, note: string, core = false): PowerPick {
  const entry = glossary[id];
  if (!entry) return { id, name: id, effect: "", note, core };
  return { id, ...entry, rarity: entry.rarity as PowerPick["rarity"], note, core };
}

export default edition(
  {
    revision: { version: "1.1.5", patch: "7.12", reviewedAt: "2026-12-28" },
    overview: {
      headline: "아군이 살아남을 수 있는 적부터 타격하세요",
      intro:
        "공격력이 낮은 적을 도전자로 끌어내 타격을 쌓으세요. 가렌이 레벨 업하면 수비 라운드에도 결집으로 공격할 수 있습니다.",
      win: "가렌이 두 번 타격하면 레벨 업합니다. 레벨 업하면 매 라운드 시작 시 결집해 수비 라운드에도 공격을 이어 갑니다.",
    },
    tactics: [
      [
        "첫 손패",
        "다른 아군이 나오면 도전자를 얻는 1비용 날쌘깃털 추적자와 아군에게 보호막을 씌워 안전하게 타격하도록 돕는 빛의 강철단 수호자를 우선 남기세요. 날카로운 시야는 교전에서 아군을 살려 타격 강화를 챙기거나 포착 불가 적을 막을 때 든든합니다.",
      ],
      [
        "운영 주의점",
        "보호막을 씌울 아군을 먼저 내고 안전하게 타격할 상대를 고르세요. 상대가 피해 주문을 쓸 마나를 남겨 뒀다면 전투 강화 주문은 상대 주문을 보고 아껴 쓰는 편이 안전합니다.",
      ],
    ],
    growth: [
      [
        "2성 정의",
        "시작 마나가 1 늘고 매 라운드 시작 시 손에 일대일 결투가 없으면 한 장씩 생성됩니다. 일대일 결투로 가렌의 타격 횟수를 빠르게 채우면 레벨 업과 능력치 성장이 동시에 앞당겨집니다.",
      ],
      [
        "3성 데마시아의 힘 II",
        "아군이 타격할 때마다 얻는 강화가 +1|+1에서 +2|+2로 두 배가 됩니다. 일대일 결투와 교전을 한두 번만 거쳐도 아군 능력치가 빠르게 불어나 중반 전장 싸움에서 밀리지 않습니다.",
      ],
    ],
    builds: [
      {
        title: "데마시아의 의지 / 용맹의 찬가",
        condition: "유물 슬롯 3개",
        priority: "general",
        slots: ["R0184", "R0037", "R0113"],
        tip: "숨겨진 고서로 회복한 주문 마나로 용맹의 찬가의 배가된 용기를 써서 가렌의 공격력을 두 배로 키우세요. 데마시아의 의지 효과 덕분에 일대일 결투 같은 비전투 타격의 초과 피해까지 적 넥서스로 들어갑니다.",
      },
      {
        title: "대천사의 지팡이 / 화학공학 복제기",
        condition: "3성 추천 / 유물 슬롯 3개",
        stage: { star: 3, reason: "대천사의 지팡이로 매 라운드 주문 마나를 채우면 대장군의 대책으로 받은 챔피언 주문을 쓰기 좋습니다." },
        priority: "accessible",
        slots: ["R0013", "R0048", "R0020"],
        tip: "대천사의 지팡이로 주문 마나를 확보해 대장군의 대책이 매 라운드 주는 챔피언 주문으로 아군을 강화하세요. 마나 보석이 6개 이상 모이면 화학공학 복제기로 챔피언 주문과 일대일 결투가 두 번씩 발동해 전장을 순식간에 밀어붙입니다.",
      },
      {
        title: "칠흑의 방패 / 대장군의 대책 / 공허 태생 껍질",
        adventures: ["zoe"],
        condition: "10성 조이 모험",
        priority: "adventure",
        slots: ["R0114", "R0020", "R0049"],
        communitySources: [zoeSource(1, 3, 227)],
        tip: "이 기록은 지원 챔피언 피오라와 복제를 함께 썼습니다. 가렌의 챔피언 주문으로 피오라가 약한 포로를 타격하게 하고 네 번 처치할 때까지 피오라를 지키세요.",
      },
      {
        title: "감시자의 판금 / 데마시아의 의지 / 내면의 야수",
        adventures: ["zoe"],
        zoeEvidence: "guide",
        condition: "10성 조이 모험",
        priority: "adventure",
        slots: ["R0159", "R0184", "R0080"],
        communitySources: [zoePost(652160), zoePost(682887)],
        tip: "보호막이 사라진 뒤에도 가렌이 살아남을 수 있는 포로에게 일대일 결투를 쓰세요. 가렌이 피해를 버티면 +3|+3을 얻고 비전투 타격의 초과 피해는 적 넥서스로 들어갑니다.",
      },
    ],
    powers: [
      pickPower(
        "P0112",
        "가렌이 레벨 업하기 전부터 매 라운드 결집해 수비 라운드에도 공격으로 타격 스택을 쌓고 성장할 수 있습니다.",
        true,
      ),
      pickPower(
        "P0069",
        "공격력 5 이상으로 소환된 가렌과 강화된 아군이 나오자마자 최약인 적을 타격해 레벨 업과 보드 정리를 동시에 앞당깁니다.",
        true,
      ),
      pickPower(
        "P0111",
        "매 라운드 회복되는 주문 마나로 일대일 결투와 전투 강화 주문을 부담 없이 사용할 수 있습니다.",
      ),
      pickPower(
        "P0071",
        "타격마다 커지는 아군의 초과 피해를 적 넥서스로 연결해 중반 이후 결정력을 크게 높입니다.",
      ),
      pickPower(
        "P0821",
        "아군이 타격할 때마다 공격력이 추가로 올라 가렌의 별 능력치 강화와 맞물려 전장을 빠르게 키웁니다.",
      ),
    ],
    powersNote:
      "아군을 살리며 타격 횟수를 쌓는 능력과 매 라운드 공격·주문 마나를 보조하는 능력을 우선 고르세요. 적 유닛을 소환만으로 정리하는 트리파르의 힘과 매 라운드 결집하는 지배는 가렌의 레벨 업 조건을 직접 당겨 줍니다.",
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
