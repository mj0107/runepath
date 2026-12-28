import { zoePost, zoeSource } from "@/content/adventures/zoe-source";
import { edition } from "../edition";
import powerGlossary from "@/content/glossary/powers.generated.json";
import type { PowerPick } from "../types";
import { sources } from "@/content/sources";
import wiki from "@/content/sources/wiki/morgana.json";
import relicGuide from "@/content/sources/runeterra-relics/morgana.json";
import regional from "@/content/sources/dcinside/680512.json";

const glossary = powerGlossary as Record<string, { name: string; effect: string; rarity: string }>;
const pickPower = (id: string, note: string, core = false): PowerPick => {
  const entry = glossary[id];
  return { id, name: entry?.name ?? id, effect: entry?.effect ?? "", rarity: entry?.rarity as PowerPick["rarity"], note, ...(core ? { core: true } : {}) };
};

export default edition(
  {
    revision: { version: "1.2.4", patch: "7.12", reviewedAt: "2026-12-28" },
    overview: {
      headline: "위협적인 적에게 족쇄를 겹치세요",
      intro:
        "같은 적을 반복 지정해 족쇄 저주를 풀기 어렵게 만들고 모르가나의 체력 흡수로 버티는 챔피언입니다.",
      win: "유닛을 열 번 이상 대상으로 지정하면 모르가나가 레벨 업합니다. 이후 공격할 때마다 저주받지 않은 가장 강한 적에게 족쇄를 걸고 저주받은 적에게 피해 3, 적 넥서스에 피해 2를 입힙니다.",
    },
    tactics: [
      [
        "첫 손패",
        "초반 교전을 버텨 줄 1비용 솔라리 병사와 2비용 압도 유닛 놀란 쿵쿵이를 우선 남기세요. 2비용 즉발 주문인 쉿은 적의 까다로운 효과를 침묵으로 지우면서 1성 족쇄 저주까지 함께 걸기 좋습니다.",
      ],
      [
        "운영 주의점",
        "약한 적까지 골고루 묶기보다 다음 공격에서 가장 위험한 적에게 대상 지정을 몰아 주세요. 한 유닛에 족쇄 저주가 겹칠수록 상대가 마나를 써서 풀기가 훨씬 어려워집니다.",
      ],
    ],
    growth: [
      [
        "2성 짓누르는 죄책감",
        "시작 마나가 1 늘어 1라운드부터 놀란 쿵쿵이나 쉿을 여유 있게 꺼낼 수 있습니다. 라운드 종료마다 저주받은 적에게 피해를 2 입히고 적 손의 저주 1장당 넥서스에 피해를 1 주어 묶기만 해도 적 유닛과 넥서스가 함께 깎입니다.",
      ],
      [
        "3성 묶인 날개 II",
        "대상을 지정할 때 족쇄를 거는 1성 효과에 더해 적 저주 카드의 비용이 어디에 있든 1 늘어납니다. 상대가 족쇄를 푸느라 마나를 크게 소모하게 돼 전장 주도권을 잡기 쉬워집니다.",
      ],
    ],
    builds: [
      {
        title: "메아리치는 영혼 / 화학공학 복제기",
        condition: "유물 슬롯 3개",
        priority: "general",
        additionalSources: [zoePost(682887), zoeSource(1, 5, 481)],
        adventures: ["zoe"],
        zoeEvidence: "guide",
        zoeTip: "매 라운드 받는 모르가나의 챔피언 주문으로 위협적인 적을 묶으세요. 마나 보석이 6개가 되면 주문을 복사해 적이 족쇄를 풀 때 쓸 마나를 늘릴 수 있습니다.",
        slots: ["R0061", "R0048", "R0020"],
        tip: "메아리치는 영혼으로 챔피언 주문의 비용을 줄이고 대장군의 대책으로 매 라운드 보충하세요. 마나 보석이 6개가 되면 화학공학 복제기로 주문을 두 번씩 써서 적이 풀어야 할 족쇄 저주 비용을 크게 불릴 수 있습니다.",
      },
      {
        adventures: ["zoe"],
        zoeEvidence: "guideVideo",
        zoeTip: "적이 포로를 채운 뒤 모르가나를 내 사악한 수확으로 변신 전에 치우고, 매 라운드 채워지는 주문 마나와 챔피언 주문으로 적 챔피언을 묶으세요.",
        title: "대천사의 지팡이 / 대장군의 대책",
        condition: "유물 슬롯 3개",
        priority: "accessible",
        additionalSources: [zoeSource(1, 5, 485), { title: "YouTube", url: "https://www.youtube.com/watch?v=04L2Zj9VFOg" }],
        slots: ["R0013", "R0020", "R0090"],
        tip: "대천사의 지팡이로 주문 마나를 확보하고 대장군의 대책으로 매 라운드 챔피언 주문을 받아 오세요. 사악한 수확으로 전장을 한 번 정리한 뒤 새로 나오는 적 유닛까지 계속 족쇄로 묶으면 안정적으로 버틸 수 있습니다.",
      },
      {
        title: "이글거리는 광휘 / 숨겨진 고서 / 사기 주사위",
        condition: "6성 추천 / 유물 슬롯 3개",
        stage: { star: 6, reason: "적에게 저주를 걸 때마다 모든 아군의 공격력이 오릅니다. 지원 챔피언에게 집중의 수정을 주는 별까지 찍었을 때 추천합니다." },
        priority: "general",
        slots: ["R0123", "R0113", "R0115"],
        tip: "사기 주사위로 다시 받기 횟수를 늘려 비용이 낮은 지원 챔피언을 찾으세요. 지원 챔피언을 낸 뒤 숨겨진 고서로 회복한 주문 마나를 써서 적을 저주하세요.",
      },
    ],
    powers: [
      pickPower(
        "P0111",
        "매 라운드 주문 마나를 채워 줘 초반부터 쉿과 챔피언 주문을 막힘없이 쓰고 족쇄를 겹칠 수 있습니다.",
        true,
      ),
      pickPower(
        "P0104",
        "매 라운드 받는 일회용 단검으로 적은 마나만 쓰고 적을 대상으로 지정해 1성 족쇄 저주를 쉽게 걸 수 있습니다.",
        true,
      ),
      pickPower(
        "P0074",
        "매 턴 처음 쓰는 카드를 복사해 대상 지정 횟수와 족쇄 중첩 속도를 크게 끌어올립니다.",
      ),
      pickPower(
        "P0064",
        "가장 강한 적을 라운드마다 기절시켜 족쇄로 묶어 두는 동안 받는 피해를 확실히 줄여 줍니다.",
      ),
      pickPower(
        "P0083",
        "2성 효과나 주문으로 적에게 피해를 줄 때마다 공격력까지 깎아 버티기가 훨씬 편해집니다.",
      ),
      pickPower(
        "P0107",
        "가장 강한 적의 공격력을 0으로 묶어 족쇄가 모자란 초반 라운드에도 안전하게 교전을 넘길 수 있습니다.",
      ),
    ],
    powersNote:
      "매 라운드 저렴하게 적을 대상으로 지정할 수 있는 능력과 주문 마나 회복을 우선 고르세요. 약한 적을 기절·동상시켜 묶는 능력은 족쇄가 겹치기 전까지 시간을 버는 데 도움이 됩니다.",
    powerRefs: [sources.riotPowers],
  },
  {
    wiki,
    relicGuide,
    regional,
    cardSet: {
      title: "Data Dragon 카드",
      url: "https://dd.b.pvp.net/7_12_0/set8/ko_kr/data/set8-ko_kr.json",
    },
  },
);
