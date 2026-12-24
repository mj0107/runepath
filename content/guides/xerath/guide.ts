import { edition } from "../edition";
import powerGlossary from "@/content/glossary/powers.generated.json";
import type { PowerPick } from "../types";
import { sources } from "@/content/sources";
import wiki from "@/content/sources/wiki/xerath.json";
import relicGuide from "@/content/sources/runeterra-relics/xerath.json";

const glossary = powerGlossary as Record<string, { name: string; effect: string; rarity: string }>;
const pickPower = (id: string, note: string, core = false): PowerPick => {
  const entry = glossary[id];
  return { id, name: entry?.name ?? id, effect: entry?.effect ?? "", rarity: entry?.rarity as PowerPick["rarity"], note, ...(core ? { core: true } : {}) };
};

export default edition(
  {
    revision: { version: "1.1.2", patch: "7.12", reviewedAt: "2026-12-24" },
    overview: {
      headline: "명소가 깨질 때 적이 있게 하세요",
      intro:
        "초읽기가 짧은 명소를 연달아 파괴해 가장 강한 적에게 피해를 누적하세요.",
      win: "아군 명소를 네 개 이상 파괴하면 제라스가 2레벨로 올라가고 이후 태양 원판을 복원하면 3레벨이 됩니다. 3레벨에서는 명소 파괴와 라운드 시작마다 피해를 5 입히고 쓰러지는 적을 소멸시킵니다.",
    },
    tactics: [
      [
        "첫 손패",
        "대지의 파동으로 파도치는 사막 둘을 깔아 명소 파괴 재료를 확보하고 파멸의 시종으로 직접 명소를 깨며 초반 피해를 터뜨리세요. 황무지를 걷는 자는 비용이 3이라 명소 파괴 수단이 함께 잡혔을 때 남기면 압도 유닛으로 키우기 좋습니다.",
      ],
      [
        "운영 주의점",
        "마나 보석을 파괴하는 효과를 남발하면 다음 라운드에 핵심 카드를 낼 마나가 모자랄 수 있습니다. 남은 마나 보석 수를 확인하고 사용하세요.",
      ],
    ],
    growth: [
      [
        "2성 비전 연마",
        "시작 마나가 1 늘어나 대지의 파동이나 파멸의 시종을 초반부터 굴리기 편해집니다. 명소를 소환할 때마다 손에 없으면 마법사의 고서 1장을 얻어 명소 연계와 주문 활용이 끊기지 않습니다.",
      ],
      [
        "3성 신흥 초월체 II",
        "1성의 명소와 마나 보석 파괴 시 피해 3 효과에 더해 둘 중 어느 것이든 여덟 개를 파괴하면 태양 원판이 복원됩니다. 태양 원판을 따로 덱에서 찾지 않아도 제라스 3레벨까지 안정적으로 도달할 수 있습니다.",
      ],
    ],
    builds: [
      {
        title: "찾아낸 행운 / 별에게 선택받은 자",
        condition: "유물 슬롯 3개",
        priority: "general",
        slots: ["R0062", "R0058", "R0113"],
        tip: "찾아낸 행운으로 뽑은 0비용 카드와 숨겨진 고서의 주문 마나로 명소 파괴 시점을 자유롭게 조절하세요. 대상 지정과 생성 카드가 이어지면 별에게 선택받은 자의 운명과 증강으로 제라스의 능력치도 함께 올라갑니다.",
      },
    ],
    powers: [
      pickPower(
        "P0232",
        "라운드 시작마다 일회용 초읽기 명소를 만들고 소환 시 2라운드 진행시켜 명소 파괴와 3레벨 달성을 앞당깁니다.",
        true,
      ),
      pickPower(
        "P0130",
        "시작 마나가 늘어나고 아군 명소가 파괴될 때마다 모든 아군의 공격력이 올라갑니다.",
        true,
      ),
      pickPower(
        "P0384",
        "라운드마다 처음 내는 명소의 비용만큼 마나를 돌려받아 명소 연계를 매끄럽게 이어갈 수 있습니다.",
      ),
      pickPower(
        "P0111",
        "라운드마다 주문 마나를 채워 줘 마법사의 고서와 명소 파괴 주문 활용이 편해집니다.",
      ),
      pickPower(
        "P0075",
        "매 라운드 마나 보석을 하나 더 얻어 제라스의 마나 보석 파괴 효과로 생기는 공백을 메웁니다.",
      ),
      pickPower(
        "P0113",
        "주문 비용을 1 낮춰 마법사의 고서와 명소 생성 주문을 가볍게 돌릴 수 있습니다.",
      ),
    ],
    powersNote:
      "아군 명소나 마나 보석을 소모하는 구성이라 초반 마나와 명소 수급이 끊기지 않게 능력을 고르세요.",
    powerRefs: [sources.riotPowers],
  },
  {
    wiki,
    relicGuide,
    cardSet: {
      title: "Data Dragon 카드",
      url: "https://dd.b.pvp.net/7_12_0/set5/ko_kr/data/set5-ko_kr.json",
    },
  },
);
