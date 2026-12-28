import { zoePost, zoeSource } from "@/content/adventures/zoe-source";
import { edition } from "../edition";
import powerGlossary from "@/content/glossary/powers.generated.json";
import type { PowerPick } from "../types";
import { sources } from "@/content/sources";
import wiki from "@/content/sources/wiki/shyvana.json";
import relicGuide from "@/content/sources/runeterra-relics/shyvana.json";
import regional from "@/content/sources/dcinside/652160.json";

const glossary = powerGlossary as Record<string, { name: string; effect: string; rarity: string }>;
const pickPower = (id: string, note: string, core = false): PowerPick => {
  const entry = glossary[id];
  return { id, name: entry?.name ?? id, effect: entry?.effect ?? "", rarity: entry?.rarity as PowerPick["rarity"], note, ...(core ? { core: true } : {}) };
};

export default edition(
  {
    revision: { version: "1.1.6", patch: "7.12", reviewedAt: "2026-12-28" },
    overview: {
      headline: "용을 낼 때 처치할 적을 남기세요",
      intro: "소환 타격으로 약한 적을 정리하고 분노로 강해진 용 아군을 앞세우세요.",
      win: "용 아군들이 피해를 16 이상 입히면 용 쉬바나로 레벨 업합니다. 이후 공격할 때마다 이 라운드에 +2|+2를 얻고 비용이 2인 일회용 맹렬한 타격을 손에 생성해 적을 계속 압박합니다.",
    },
    tactics: [
      [
        "첫 손패",
        "용의 한 끼를 미리 깔아 두면 다음 용을 낼 때 바로 타격해 피해를 쌓고 카드 1장도 뽑을 수 있습니다. 초반 전장 싸움이 필요할 때는 용 감시단 장교나 대결을 함께 남겨 도전자 각을 잡으세요.",
      ],
      [
        "운영 주의점",
        "가장 약한 적에게 보호막이 있다면 용을 내기 전에 먼저 벗기세요. 보호막에 막히면 소환 타격 피해와 분노 발동을 놓치게 됩니다.",
      ],
    ],
    growth: [
      [
        "2성 일족의 분노",
        "시작 마나가 1 늘어나고 모든 용 아군이 분노를 얻습니다. 분노로 얻는 능력치가 전장과 손에 있는 모든 용 아군에게 공유되어 뒤이어 나오는 용까지 한꺼번에 강해집니다.",
      ],
      [
        "3성 용의 숨결 II",
        "용 소환 시 가장 약한 적에게 주는 효과가 1성의 고정 피해 3에서 직접 타격으로 바뀝니다. 강해진 용의 공격력이 그대로 들어가고 쉬바나의 레벨 업 피해량과 분노 처치까지 함께 챙기기 쉬워집니다.",
      ],
    ],
    builds: [
      {
        title: "메아리치는 영혼 / 수호자의 보주",
        condition: "6성 추천 / 유물 슬롯 3개",
        priority: "consensus",
        additionalSources: [regional],
        stage: { star: 6, reason: "공격할 때 뽑은 용이 바로 전투에 합류합니다. 메아리치는 영혼으로 덱에 쉬바나를 늘려 수호자의 보주를 자주 발동하세요." },
        slots: ["R0061", "R0052", "R0052"],
        tip: "메아리치는 영혼으로 덱에 쉬바나를 늘려 반복 소환하세요. 소환할 때마다 수호자의 보주 두 개의 서사급 아이템과 3성의 소환 타격이 동시에 발동합니다.",
      },
      {
        title: "대장군의 대책 / 추적자의 검",
        condition: "3성 추천 / 유물 슬롯 3개",
        priority: "accessible",
        stage: { star: 3, reason: "소환 시 타격에 추적자의 검을 더해 레벨 업을 앞당기고 크라운가드 유산으로 추가 공격을 노리세요." },
        slots: ["R0020", "R0040", "R0001"],
        tip: "추적자의 검의 소환 타격만으로 바로 레벨 업할 상황이라면 공격 토큰을 먼저 쓰세요. 공격을 마친 뒤 쉬바나를 내야 크라운가드 유산의 결집을 온전히 활용할 수 있습니다.",
      },
      {
        title: "메아리치는 영혼 / 천상의 지팡이 / 공허 태생 껍질",
        adventures: ["zoe"],
        zoeEvidence: "guideVideo",
        condition: "10성 조이 모험",
        priority: "consensus",
        slots: ["R0061", "R0153", "R0049"],
        communitySources: [
          zoeSource(2, 6, 597),
          zoePost(682887),
          { title: "YouTube", url: "https://www.youtube.com/watch?v=1g2r8QTDRk0" },
        ],
        tip: "레벨 업한 쉬바나로 공격한 뒤 공격 토큰이 없을 때 맹렬한 타격으로 포로를 처치하세요. 쉬바나가 피해를 버티고 체력을 회복하면 천상의 지팡이로 라운드마다 한 번 결집합니다.",
      },
    ],
    powers: [
      pickPower("P0069", "용의 숨결 II 소환 타격과 겹쳐 최약의 적을 연속으로 정리하고 레벨 업 피해량까지 빠르게 채웁니다.", true),
      pickPower("P0091", "용이 아닌 아군도 용으로 취급되어 일족의 분노 공유와 소환 타격을 함께 받습니다.", true),
      pickPower("P0074", "매 라운드 첫 용이나 쉬바나를 복사해 소환 타격과 전장 압박을 두 배로 늘립니다."),
      pickPower("P0078", "전장과 손에 있는 용 아군이 매 라운드 함께 커져 중반 이후 교전에서 밀리지 않습니다."),
      pickPower("P0008", "소환 타격과 전투를 반복할수록 용 아군의 능력치가 계속 불어납니다."),
      pickPower("P0116", "용마다 무작위 키워드를 붙여 분노로 커진 능력치를 더 잘 활용합니다."),
    ],
    powersNote: "약한 적을 타격하기 전에 보호막으로 막히면 소환 타격 피해와 분노 발동을 놓칩니다. 하루살이나 자멸성 토큰을 늘리는 능력은 분노로 키울 핵심 용의 자리와 템포를 뺏기 쉬우므로 피하세요.",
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
