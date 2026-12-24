import { edition } from "../edition";
import powerGlossary from "@/content/glossary/powers.generated.json";
import type { PowerPick } from "../types";
import { sources } from "@/content/sources";
import wiki from "@/content/sources/wiki/thresh.json";
import relicGuide from "@/content/sources/runeterra-relics/thresh.json";
import regional from "@/content/sources/dcinside/652162.json";

const glossary = powerGlossary as Record<string, { name: string; effect: string; rarity: string }>;
const pickPower = (id: string, note: string, core = false): PowerPick => {
  const entry = glossary[id];
  return { id, name: entry?.name ?? id, effect: entry?.effect ?? "", rarity: entry?.rarity as PowerPick["rarity"], note, ...(core ? { core: true } : {}) };
};

export default edition(
  {
    revision: { version: "1.1.2", patch: "7.12", reviewedAt: "2026-12-24" },
    overview: {
      headline: "쓰레쉬가 볼 수 있게 교환하세요",
      intro:
        "쓰레쉬를 낸 뒤 저비용 유닛들을 교환해 레벨 업을 채우고 공격 시 지원 챔피언을 불러내세요.",
      win: "쓰레쉬가 소환된 상태에서 유닛 여섯 이상이 사망하면 레벨 업합니다. 이후 처음 공격할 때 덱이나 손에서 다른 챔피언 하나를 공격 준비 상태로 불러내 단번에 전장 힘을 키울 수 있습니다.",
    },
    tactics: [
      [
        "첫 손패",
        "날개와 파도와 간수의 사냥감으로 초반에 희생할 저비용 유닛을 넉넉히 확보하세요. 사악한 연회는 상대 체력을 1 흡수하면서 새끼거미를 소환해 방어와 사망 횟수를 함께 채우기 좋습니다.",
      ],
      [
        "모험 중 선택",
        "지원 챔피언은 소환만으로도 강한 고비용 챔피언을 우선 고르세요. 쓰레쉬의 레벨 업 공격으로 마나 없이 바로 전장에 불러낼 수 있습니다.",
      ],
    ],
    growth: [
      [
        "2성 이리 나와, 놀아보자!",
        "시작 마나가 1 늘어나고 게임 중 사망한 아군 하나당 쓰레쉬의 비용이 1 줄어듭니다. 초반에 저비용 유닛을 교환하는 것만으로 5비용 쓰레쉬를 훨씬 일찍 전장에 올릴 수 있습니다.",
      ],
      [
        "3성 비명을 음미하다 II",
        "라운드 시작 강화 대상이 1성의 사망한 아군에서 적을 포함한 사망한 모든 유닛으로 넓어집니다. 적 유닛을 처치해도 +1|+1과 키워드를 가져오므로 교전할수록 아군이 빠르게 강해집니다.",
      ],
    ],
    builds: [
      {
        title: "영혼 랜턴 / 별 보석",
        condition: "유물 슬롯 3개",
        priority: "general",
        slots: ["R0139", "R0043", "R0050"],
        tip: "돌풍의 정찰로 쓰레쉬가 두 번 공격하면 영혼 랜턴 효과로 덱에서 챔피언 복사본을 연달아 불러낼 수 있습니다. 손에 들어온 챔피언도 별 보석의 비용 감소 덕분에 저렴하게 바로 낼 수 있습니다.",
      },
      {
        title: "영혼 랜턴 / 그림자의 사도",
        condition: "유물 슬롯 3개",
        priority: "general",
        slots: ["R0139", "R0060", "R0064"],
        tip: "값싼 아군을 먼저 깔아 두면 그림자의 사도로 쓰레쉬를 일찍 내면서 동시에 아군 사망 횟수도 채울 수 있습니다. 수호자의 서약으로 덱에 능력치가 두 배인 2레벨 챔피언을 채워 영혼 랜턴으로 계속 불러내세요.",
      },
    ],
    powers: [
      pickPower("P0109", "매 라운드 희생할 저비용 유닛을 자동 공급해 쓰레쉬 비용 감소, 레벨 업, 별 능력 강화를 모두 빠르게 채웁니다.", true),
      pickPower("P0062", "하루살이 쓰레쉬가 함께 소환되어 레벨 업 공격으로 지원 챔피언을 두 번 불러내거나 사망 횟수를 빠르게 쌓기 좋습니다.", true),
      pickPower("P0112", "매 라운드 공격 토큰을 얻어 아군 교환 타이밍을 잡고, 레벨 업 후 공격으로 지원 챔피언을 바로 불러낼 수 있습니다."),
      pickPower("P0075", "마나가 빠르게 늘어나 쓰레쉬와 지원 챔피언을 초반부터 여유 있게 전개할 수 있습니다."),
      pickPower("P0116", "소환되는 아군이 무작위 키워드를 들고 나오므로, 사망 시 1·3성 능력으로 넘겨줄 키워드가 계속 늘어납니다."),
      pickPower("P0090", "쓰레쉬의 키워드 계승 능력으로 쌓은 키워드가 곧장 추가 능력치로 이어집니다."),
    ],
    powersNote: "아군 유닛이 적에게만 묶여 사망 횟수를 채우기 어려운 느린 방어 위주 능력보다, 매 라운드 유닛을 공급하거나 키워드를 늘려 주는 능력을 우선 고르세요.",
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
