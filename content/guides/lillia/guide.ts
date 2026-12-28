import { zoePost, zoeSource } from "@/content/adventures/zoe-source";
import { edition } from "../edition";
import powerGlossary from "@/content/glossary/powers.generated.json";
import type { PowerPick } from "../types";
import { sources } from "@/content/sources";
import wiki from "@/content/sources/wiki/lillia.json";
import relicGuide from "@/content/sources/runeterra-relics/lillia.json";
import regional from "@/content/sources/dcinside/680509.json";

const glossary = powerGlossary as Record<string, { name: string; effect: string; rarity: string }>;
const pickPower = (id: string, note: string, core = false): PowerPick => {
  const entry = glossary[id];
  return { id, name: entry?.name ?? id, effect: entry?.effect ?? "", rarity: entry?.rarity as PowerPick["rarity"], note, ...(core ? { core: true } : {}) };
};

export default edition(
  {
    revision: { version: "1.3.3", patch: "7.12", reviewedAt: "2026-12-28" },
    overview: {
      headline: "잠든 아군의 소환 효과를 다시 쓰세요",
      intro:
        "릴리아를 재소환해 영혼을 쌓고 상대의 공격이 끝난 뒤 다음 수면을 준비하세요.",
      win: "아군이나 명소를 열다섯 이상 소환하면 릴리아가 레벨 업합니다. 이후 다른 아군을 수면 상태로 만들면 즉시 깨어나며 영혼 효과까지 얻습니다.",
    },
    tactics: [
      [
        "첫 손패",
        "초반 전개를 맡을 꼬마 요정들과 녹색숲 파수꾼을 우선 남기세요. 4비용 신속 주문인 뇌진탕 유발자는 상대의 강한 공격을 기절로 끊고 용의 꼬리까지 보탤 때 유용합니다.",
      ],
      [
        "운영 주의점",
        "수비 직전에 마지막 방어 유닛을 재우지 마세요. 릴리아를 재울 때는 대신 방어해 줄 아군을 남겨 두는 편이 안전합니다.",
      ],
    ],
    growth: [
      [
        "2성 너무 졸려요",
        "시작 마나가 1 늘어 1라운드부터 녹색숲 파수꾼이나 꼬마 요정들을 편하게 전개할 수 있습니다. 매 라운드 손에 피어나는 봉오리가 생기거나 비용이 줄어 아군을 꾸준히 재우고 깨우기도 쉽습니다.",
      ],
      [
        "3성 달콤한 꿈 II",
        "1성에서는 사용하지 않고 소환한 유닛에 영혼이 한 번 붙지만 3성에서는 두 번 붙습니다. 수면에서 깨어난 릴리아와 아군 능력치가 훨씬 빠르게 불어나 전장 싸움이 수월해집니다.",
      ],
    ],
    builds: [
      {
        adventures: ["zoe"],
        zoeEvidence: "guide",
        zoeTip: "저렴해진 수면 주문으로 릴리아를 재웠다가 적이 포로나 챔피언을 깔면 깨워 추적자의 검 두 번 타격으로 전장을 계속 정리하세요.",
        title: "메아리치는 영혼 / 추적자의 검",
        condition: "유물 슬롯 3개",
        priority: "consensus",
        additionalSources: [zoeSource(4, 6, 393), zoePost(677810), regional],
        slots: ["R0061", "R0040", "R0040"],
        tip: "상대 전장에 적이 둘 이상 남았을 때 수면에서 릴리아를 깨우세요. 추적자의 검 두 개가 연속으로 발동해 적을 한꺼번에 정리할 수 있습니다.",
      },
      {
        title: "메아리치는 영혼 / 수호자의 보주",
        adventures: ["zoe"],
        zoeEvidence: "guides",
        condition: "10성 조이",
        priority: "consensus",
        additionalSources: [zoePost(682887), zoeSource(3, 6, 392), regional],
        slots: ["R0061", "R0052", "R0052"],
        tip: "불필요한 카드를 줄여 덱을 가볍게 유지하세요. 릴리아가 깨어날 때마다 수호자의 보주 두 개의 서사급 아이템이 핵심 카드에 몰립니다.",
      },
      {
        title: "유령 가위 / 형태변환기 / 죽음의 항거",
        condition: "6성 추천 / 유물 슬롯 3개",
        stage: { star: 6, reason: "라운드 첫 유닛의 하루살이 복사본이 공격에 나섭니다. 죽음의 항거를 장착한 릴리아의 복사본은 공격 중에 죽지 않습니다." },
        priority: "general",
        slots: ["R0092", "R0081", "R0059"],
        tip: "릴리아를 라운드 첫 유닛으로 내세요. 직접 공격할 때는 릴리아 오른쪽에 추종자를 두어 유령 가위로 복사하세요.",
      },
      {
        title: "추적자의 검 2개 / 수호자의 보주",
        condition: "월간 도전",
        priority: "consensus",
        slots: ["R0040", "R0040", "R0052"],
        communitySources: [
          regional,
          { title: relicGuide.title, url: relicGuide.url + "#build-monthly-challenger" },
        ],
        tip: "적이 공격하기 전에 릴리아를 깨우세요. 추적자의 검 두 개로 가장 약한 적부터 두 번 타격합니다. 수호자의 보주로는 덱에 있는 무작위 카드 3장에 서사급 아이템을 붙입니다.",
      },
    ],
    powers: [
      pickPower("P0074", "매 라운드 첫 카드가 복사돼 릴리아 전개와 수면 주문을 두 배로 돌리기 좋습니다."),
      pickPower("P0084", "피어나는 봉오리 등 생성된 카드 비용이 줄어 아군을 재우고 깨우는 회전이 빨라집니다.", true),
      pickPower("P0069", "영혼으로 공격력 5를 넘긴 아군이 수면에서 깨어날 때마다 최약인 적을 타격합니다.", true),
      pickPower("P0062", "릴리아를 낼 때 하루살이 복사본이 소환돼 소환 효과와 유물 발동을 한 번 더 챙깁니다.", true),
      pickPower("P0111", "매 라운드 주문 마나가 차올라 피어나는 봉오리와 방어 주문을 꾸준히 쓸 수 있습니다."),
      pickPower("P0113", "주문 비용이 줄어 수면 주문과 뇌진탕 유발자를 가볍게 운용할 수 있습니다."),
      pickPower("P0116", "수면에서 깨어나는 아군에게 매번 무작위 키워드가 붙어 전장 유지력이 올라갑니다."),
    ],
    powersNote: "수비 직전에 마지막 방어 유닛을 재우는 능력이나 플레이어가 생성한 카드 비용을 올리는 저주 효과는 릴리아의 회전율을 떨어뜨리므로 피하세요.",
    powerRefs: [sources.riotPowers],
  },
  {
    wiki,
    relicGuide,
    regional,
    cardSet: {
      title: "Data Dragon 카드",
      url: "https://dd.b.pvp.net/7_12_0/set9/ko_kr/data/set9-ko_kr.json",
    },
  },
);
