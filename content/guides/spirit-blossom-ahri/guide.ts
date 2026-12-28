import { zoePost, zoeSource } from "@/content/adventures/zoe-source";
import { edition } from "../edition";
import powerGlossary from "@/content/glossary/powers.generated.json";
import type { PowerPick } from "../types";
import { sources } from "@/content/sources";
import wiki from "@/content/sources/wiki/spirit-blossom-ahri.json";
import relicGuide from "@/content/sources/runeterra-relics/spirit-blossom-ahri.json";
import regional from "@/content/sources/dcinside/680516.json";

const glossary = powerGlossary as Record<string, { name: string; effect: string; rarity: string }>;
const pickPower = (id: string, note: string, core = false): PowerPick => {
  const entry = glossary[id];
  return { id, name: entry?.name ?? id, effect: entry?.effect ?? "", rarity: entry?.rarity as PowerPick["rarity"], note, ...(core ? { core: true } : {}) };
};

export default edition(
  {
    revision: { version: "1.1.6", patch: "7.12", reviewedAt: "2026-12-28" },
    overview: {
      headline: "주문을 쓰기 전에 여우불 자리를 비우세요",
      intro:
        "비용이 높은 주문으로 강한 여우불을 만들어 공격이나 방어에 참여하도록 미리 쓰세요.",
      win: "하루살이 아군들이 피해를 25 이상 입히면 여우의 영혼으로 레벨 업합니다. 레벨 업 뒤에는 공격받을 때도 여우불을 소환해 방어하므로 수비가 훨씬 안정됩니다.",
    },
    tactics: [
      [
        "첫 손패",
        "운명의 꽃잎은 1마나로 패를 순환하거나 3마나로 서사급 아이템과 큰 여우불을 노릴 수 있어 우선 남기세요. 정기 도둑과 대련하는 제자도 초반 여우불과 함께 전장을 채우기 좋습니다.",
      ],
      [
        "모험 중 선택",
        "주문 비용을 0까지 줄이는 능력이나 아이템은 피하세요. 비용이 0이 된 주문으로는 남은 정수의 여우불이 소환되지 않습니다.",
      ],
    ],
    growth: [
      [
        "2성 인도된 영혼",
        "시작 마나가 1 늘어나고 하루살이 아군 모두가 도전자 효과를 얻습니다. 주문으로 소환한 여우불이 원하는 적을 끌어와 정리할 수 있어 전투 주도권을 잡기 쉽습니다.",
      ],
      [
        "3성 남은 정수 II",
        "비용 1 이상 주문을 쓸 때 나오는 여우불의 능력치가 1성의 기본 수치에서 주문 비용과 같은 값으로 올라갑니다. 비싼 주문을 쓸수록 여우불이 강해져 하루살이 피해 25 조건도 빠르게 채울 수 있습니다.",
      ],
    ],
    builds: [
      {
        title: "바위의 위력 / 별벼림 건틀릿",
        condition: "유물 슬롯 3개",
        priority: "general",
        slots: ["R0091", "R0082", "R0026"],
        rune: { id: "P0857" },
        tip: "바위의 위력과 빛나는 구로 거대함 조건을 채워 별벼림 건틀릿의 시작 마나를 확보하세요. 초반부터 주문을 돌려 여우불을 소환하면 바위의 위력이 부여하는 추가 체력과 위엄 덕분에 화력이 크게 올라갑니다.",
      },
      {
        title: "럭스의 찬란히 빛나는 지휘봉 / 별에게 선택받은 자",
        adventures: ["zoe"],
        zoeEvidence: "guideVideo",
        condition: "10성 조이 모험",
        priority: "adventure",
        additionalSources: [zoeSource(4, 4, 625, 638), { title: "YouTube", url: "https://www.youtube.com/watch?v=LRZZRhPu2m0" }],
        slots: ["R0098", "R0058", "R0060"],
        rune: { id: "P0084", required: true },
        tip: "엉뚱한 영감과 함께 사용하세요. 모험 중 사용하면 일회용 복사본을 만드는 비용 1 유닛을 찾으세요. 아리를 낸 뒤 0비용 복사본을 반복해서 내면 증강으로 공격력이 오릅니다.",
      },
      {
        title: "바위의 위력 / 내면의 야수 / 사기 주사위",
        adventures: ["zoe"],
        zoeEvidence: "guide",
        condition: "10성 조이 모험",
        priority: "adventure",
        slots: ["R0091", "R0080", "R0115"],
        rune: { id: "P0857" },
        communitySources: [zoePost(680516), zoePost(682887)],
        tip: "주문을 쓰기 전에 여우불이 들어갈 자리를 비우세요. 영혼의 방어구로 늘어난 체력만큼 위엄의 타격 피해가 커지니 도전자로 약한 포로를 끌어내 압도로 마무리하세요.",
      },
    ],
    powers: [
      pickPower(
        "P0074",
        "그 턴의 첫 카드로 비용이 1 이상인 주문을 쓰세요. 여우불을 한 번 더 소환할 수 있도록 전장에 두 자리를 비워 두세요.",
        true,
      ),
      pickPower(
        "P0111",
        "매 라운드 주문 마나를 회복해 초반부터 여우불을 소환할 주문을 안정적으로 돌릴 수 있습니다.",
        true,
      ),
      pickPower(
        "P0075",
        "마나 보석을 빨리 확보해 고비용 주문으로 강한 여우불을 소환하는 3성 능력과 잘 맞습니다.",
      ),
      pickPower(
        "P0026",
        "라운드 첫 주문에 사용한 마나를 주문 마나로 돌려받아 후속 주문을 이어가기 좋습니다.",
      ),
      pickPower(
        "P0071",
        "도전자와 압도가 겹치면 여우불이 적을 정리하면서 넥서스 피해와 레벨 업 조건까지 함께 채웁니다.",
      ),
    ],
    powersNote:
      "주문 비용을 0까지 줄이는 능력은 피하세요. 비용이 0이 된 주문으로는 남은 정수의 여우불이 소환되지 않습니다.",
    powerRefs: [sources.riotPowers],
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
