import { zoePost, zoeSource } from "@/content/adventures/zoe-source";
import { edition } from "../edition";
import powerGlossary from "@/content/glossary/powers.generated.json";
import type { PowerPick } from "../types";
import { sources } from "@/content/sources";
import wiki from "@/content/sources/wiki/norra.json";
import relicGuide from "@/content/sources/runeterra-relics/norra.json";
import regional from "@/content/sources/dcinside/652163.json";

const glossary = powerGlossary as Record<string, { name: string; effect: string; rarity: string }>;
const pickPower = (id: string, note: string, core = false): PowerPick => {
  const entry = glossary[id];
  return { id, name: entry?.name ?? id, effect: entry?.effect ?? "", rarity: entry?.rarity as PowerPick["rarity"], note, ...(core ? { core: true } : {}) };
};

export default edition(
  {
    revision: { version: "1.2.2", patch: "7.12", reviewedAt: "2026-12-28" },
    overview: {
      headline: "차원문이 열릴 자리를 비우세요",
      intro:
        "포착 불가인 노라로 적 넥서스를 타격해 수수께끼 차원문을 심고 카드를 뽑아 생성된 아군을 불리는 챔피언입니다.",
      win: "생성된 아군을 6번 이상 소환하면 노라가 레벨 업합니다. 이후 수수께끼 차원문이 비용 4에서 7 사이의 추종자를 불러내 전장 체급이 크게 올라갑니다.",
    },
    tactics: [
      [
        "첫 손패",
        "최후의 숨결로 차원문을 심는 2비용 고물 구성체와 생성 카드를 골라 오는 3비용 날뛰는 망원경을 우선 남기세요. 2비용 집중 주문 근접 폭발 버섯은 차원문이 열린 라운드에 쓰면 피해가 3으로 올라 초반 적 유닛을 정리하기 좋습니다.",
      ],
      [
        "운영 주의점",
        "덱에 수수께끼 차원문을 심기 전에 뽑기 카드를 먼저 다 쓰지 마세요. 전장이 6칸 가득 찬 상태에서는 차원문이 열려도 추종자가 소환되지 못하니 빈자리를 한 칸 이상 비워 두는 편이 좋습니다.",
      ],
    ],
    growth: [
      [
        "2성 나랑 놀자",
        "시작 마나가 1 늘어 1라운드부터 2비용 노라나 고물 구성체를 바로 꺼낼 수 있습니다. 게임을 시작할 때와 기본 비용 4 이상 카드를 쓸 때마다 덱 맨 위 4장에 수수께끼 차원문이 설치돼 초반부터 아군이 꾸준히 쏟아집니다.",
      ],
      [
        "3성 설탕 여섯 스푼",
        "생성된 아군을 소환할 때 받는 강화가 1성의 +1|+1에서 3성의 +3|+1로 크게 오릅니다. 차원문으로 튀어나오는 저비용 추종자도 높은 공격력을 갖추게 돼 공격과 방어 교환 모두 훨씬 유리해집니다.",
      ],
    ],
    builds: [
      {
        adventures: ["zoe"],
        zoeEvidence: "guideVideo",
        zoeTip: "숨겨진 고서로 마나를 채워 차원문을 계속 심되, 포로가 나온 뒤 손에서 챔피언을 내 심판의 저울 타격으로 약한 포로부터 끊어 두세요.",
        title: "숨겨진 고서 / 심판의 저울",
        condition: "6성 추천 / 유물 슬롯 3개",
        priority: "consensus",
        additionalSources: [zoeSource(3, 6, 532), zoePost(682887), { title: "YouTube", url: "https://www.youtube.com/watch?v=SEGTwd17OM0" }, regional],
        stage: { star: 6, reason: "차원문에서 추종자 대신 2레벨 챔피언이 나와 유령 가위로 복사할 대상이 줄어듭니다. 숨겨진 고서로 주문 마나를 채워 차원문을 더 자주 심으세요." },
        slots: ["R0113", "R0127", "R0061"],
        tip: "메아리치는 영혼으로 덱에 노라를 늘리세요. 심판의 저울은 챔피언을 손에서 낼 때 최약인 적을 타격하게 합니다. 차원문에서 바로 소환된 챔피언은 타격하지 않습니다.",
      },
      {
        title: "수호자의 서약 / 별 보석 2개",
        condition: "3성 추천",
        priority: "consensus",
        slots: ["R0064", "R0043", "R0043"],
        communitySources: [
          regional,
          { title: relicGuide.title, url: relicGuide.url + "#build-oath-gems-c3" },
        ],
        tip: "노라를 먼저 내고 수호자의 서약으로 뽑은 2레벨 챔피언을 소환하세요. 별 보석 두 개로 비용이 4 줄고 생성된 챔피언을 소환할 때마다 노라의 레벨 업 조건도 채울 수 있습니다.",
      },
      {
        title: "형태변환기 / 유령 가위",
        condition: "6성 이전 / 유물 슬롯 3개",
        priority: "general",
        stage: { star: 6, before: true, reason: "유령 가위는 추종자만 복사합니다. 차원문에서 추종자가 나올 때는 형태변환기로 비용을 높인 뒤 복사하기 좋습니다." },
        slots: ["R0081", "R0092", "R0045"],
        tip: "노라 오른쪽에 추종자를 두고 공격하세요. 형태변환기로 더 비싼 추종자로 바꾼 뒤 유령 가위로 복사하고 타락한 별 조각으로 능력치를 흡수합니다.",
      },
    ],
    powers: [
      pickPower("P0074", "매 라운드 첫 카드를 복사해 노라와 차원문·뽑기 카드를 한 번에 두 번씩 돌릴 수 있습니다.", true),
      pickPower("P0090", "환영 선물과 함께 집으면 소환되는 차원문 아군 전부의 체급이 크게 올라갑니다.", true),
      pickPower("P0116", "차원문으로 계속 소환되는 아군마다 무작위 키워드가 붙어 진화와 시너지가 뛰어납니다.", true),
      pickPower("P0075", "매 라운드 마나 보석이 늘어 기본 비용 4 이상 카드로 차원문을 더 빠르게 심을 수 있습니다."),
      pickPower("P0067", "시작 마나가 늘어 1라운드부터 노라와 뽑기 카드를 여유롭게 전개합니다."),
      pickPower("P0062", "노라의 하루살이 복사본이 소환돼 생성 아군 수와 넥서스 타격 횟수를 함께 챙깁니다."),
      pickPower("P0111", "매 라운드 회복되는 주문 마나로 뽑기·차원문 주문을 끊김 없이 사용합니다."),
    ],
    powersNote: "전장이 6칸 가득 차면 수수께끼 차원문이 열려도 아군이 소환되지 않으니 라운드 시작에 자동으로 유닛을 깔아 두는 능력은 자리를 비우기 어렵습니다.",
    powerRefs: [sources.riotPowers],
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
