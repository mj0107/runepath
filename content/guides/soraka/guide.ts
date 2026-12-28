import { zoePost, zoeSource } from "@/content/adventures/zoe-source";
import { edition } from "../edition";
import powerGlossary from "@/content/glossary/powers.generated.json";
import type { PowerPick } from "../types";
import { sources } from "@/content/sources";
import wiki from "@/content/sources/wiki/soraka.json";
import relicGuide from "@/content/sources/runeterra-relics/soraka.json";
import regional from "@/content/sources/dcinside/680512.json";

const glossary = powerGlossary as Record<string, { name: string; effect: string; rarity: string }>;
const pickPower = (id: string, note: string, core = false): PowerPick => {
  const entry = glossary[id];
  return { id, name: entry?.name ?? id, effect: entry?.effect ?? "", rarity: entry?.rarity as PowerPick["rarity"], note, ...(core ? { core: true } : {}) };
};

export default edition(
  {
    revision: { version: "1.1.5", patch: "7.12", reviewedAt: "2026-12-28" },
    overview: {
      headline: "다친 아군을 살려 두세요",
      intro:
        "체력이 높은 아군으로 적의 공격을 버틴 뒤 소라카의 지원으로 회복을 반복하세요.",
      win: "피해를 입은 아군을 4번 이상 치료하면 소라카가 레벨 업합니다. 이후에는 지원으로 체력을 완전히 회복시키고 매 라운드 첫 치료마다 카드 1장까지 뽑아 뒷심이 강해집니다.",
    },
    tactics: [
      [
        "첫 손패",
        "베푸는 자와 별치기를 우선 남겨 보석 회복과 초반 화력을 함께 챙기세요. 까다로운 적의 키워드나 효과를 끊어야 할 상대가 아니면 쉿은 초반에 무리해 들고 갈 필요는 없습니다.",
      ],
      [
        "운영 주의점",
        "소라카 오른쪽에는 체력이 가득 찬 아군보다 피해를 입은 아군을 배치하세요. 그래야 치료 횟수와 번영의 능력치 증가를 놓치지 않습니다.",
      ],
    ],
    growth: [
      [
        "2성 별의 응답",
        "라운드 시작마다 손에 별의 확산 1장을 생성하며 이미 들고 있으면 비용을 2 줄여 줍니다. 별도의 시작 마나 보너스는 없지만 다친 아군 여러 명을 저렴하게 한꺼번에 회복해 성장 속도를 크게 끌어올릴 수 있습니다.",
      ],
      [
        "3성 번영 II",
        "아군을 회복할 때 오르는 능력치가 1성의 +1|+1 고정에서 회복한 체력 1당 +1|+1로 바뀝니다. 한 번에 최대 +3|+3까지 오르므로 체력이 크게 깎인 아군을 치료할수록 전장이 빠르게 단단해집니다.",
      ],
    ],
    builds: [
      {
        title: "천상의 지팡이 / 잔인한 실험",
        condition: "유물 슬롯 3개",
        priority: "general",
        slots: ["R0153", "R0122", "R0159"],
        tip: "잔인한 실험으로 아군에게 피해 1과 압도, 여파를 먼저 준 뒤 소라카나 별의 확산으로 회복하세요. 3성 능력의 최대 +3|+3 강화와 감시자의 판금, 천상의 지팡이의 결집을 함께 터뜨리기 좋습니다.",
      },
      {
        title: "잔인한 실험 / 바위의 위력",
        condition: "유물 슬롯 3개",
        priority: "general",
        slots: ["R0122", "R0091", "R0082"],
        tip: "바위의 위력으로 소라카의 체력을 올려 거대함 조건을 채우면 별벼림 건틀릿의 시작 마나를 바로 챙길 수 있습니다. 체력이 넉넉한 아군을 일찍 펼쳐 잔인한 실험의 피해 1을 버티며 회복 성장을 쌓으세요.",
      },
      {
        title: "천상의 지팡이 / 잔인한 실험 / 찾아낸 행운",
        adventures: ["zoe"],
        zoeEvidence: "guide",
        condition: "10성 조이 모험",
        priority: "consensus",
        slots: ["R0153", "R0122", "R0062"],
        communitySources: [zoeSource(2, 6, 618), zoePost(682887)],
        tip: "체력 2 이상 아군에 잔인한 실험으로 압도를 달고 찾아낸 행운으로 0비용 카드를 뽑은 뒤, 수비 턴 회복 결집과 도전자로 변신 챔피언부터 끊으세요.",
      },
    ],
    powers: [
      pickPower(
        "P0074",
        "매 턴 처음 사용하는 소라카나 별의 확산을 복사해 회복 횟수와 번영의 능력치 증가를 두 배로 불릴 수 있습니다.",
        true,
      ),
      pickPower(
        "P0112",
        "라운드 시작마다 결집하므로 소라카의 지원과 번영으로 키운 아군으로 매 라운드 공격을 이어 가기 좋습니다.",
      ),
      pickPower(
        "P0111",
        "2성 별의 응답으로 매 라운드 손에 들어오는 별의 확산과 주문을 마나 부담 없이 쓰게 해 줍니다.",
        true,
      ),
      pickPower(
        "P0084",
        "매 라운드 생성되는 별의 확산 비용을 1 줄여 회복과 번영 성장을 초반부터 빠르게 굴릴 수 있습니다.",
      ),
      pickPower(
        "P0935",
        "체력 1로 버틴 아군을 완전히 회복시켜 아군을 잃지 않고 번영 능력치 증가를 크게 챙길 수 있습니다.",
      ),
    ],
    tooltipPowers: [
      { id: "P0044", ...powerGlossary.P0044 },
    ],
    powersNote:
      "자비로운 처치는 라운드 종료에 피해를 입은 모든 유닛을 처치합니다. 아군을 다친 채로 살려 두고 회복해야 하는 소라카의 운영과 맞지 않으므로 피하세요.",
    powerRefs: [sources.riotPowers],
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
