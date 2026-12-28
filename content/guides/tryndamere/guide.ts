import { zoePost, zoeSource } from "@/content/adventures/zoe-source";
import { edition } from "../edition";
import powerGlossary from "@/content/glossary/powers.generated.json";
import type { PowerPick } from "../types";
import { sources } from "@/content/sources";
import wiki from "@/content/sources/wiki/tryndamere.json";
import relicGuide from "@/content/sources/runeterra-relics/tryndamere.json";
import regional from "@/content/sources/dcinside/652161.json";

const glossary = powerGlossary as Record<string, { name: string; effect: string; rarity: string }>;
const pickPower = (id: string, note: string, core = false): PowerPick => {
  const entry = glossary[id];
  return { id, name: entry?.name ?? id, effect: entry?.effect ?? "", rarity: entry?.rarity as PowerPick["rarity"], note, ...(core ? { core: true } : {}) };
};

export default edition(
  {
    revision: { version: "1.1.5", patch: "7.12", reviewedAt: "2026-12-28" },
    overview: {
      headline: "출전 명령을 쓸 시점을 고르세요",
      intro:
        "대형 아군으로 전투 교환을 유도하고 트린다미어의 첫 사망을 레벨 업 기회로 쓰세요.",
      win: "트린다미어는 사망 위기에 처하면 죽는 대신 레벨 업합니다. 레벨 업하면 능력치가 9/9로 오르고 공포와 강인함이 추가되어 전장에서 버티기 쉬워집니다.",
    },
    tactics: [
      [
        "첫 손패",
        "야둘스크 설견을 남겨 공격하면서 덱 위 아군을 키우고 뾰로통한 포로로 초반 방어선을 세우세요. 강철의 영약은 1비용 즉발 주문이라 야둘스크 설견을 교전에서 살리기 좋습니다.",
      ],
      [
        "운영 주의점",
        "침묵이나 소멸을 맞으면 죽는 대신 레벨 업하는 효과가 막힙니다. 상대에게 남은 마나가 있다면 주문을 먼저 확인하고 진입하세요.",
      ],
    ],
    growth: [
      [
        "2성 피의 갈망",
        "시작 마나가 1 늘어나 초반 전개가 빨라지고 아군이 공격할 때마다 덱의 모든 아군에게 +1|+1이 부여됩니다. 초반부터 자주 공격해 두면 후반에 뽑는 대형 유닛이 훨씬 강해집니다.",
      ],
      [
        "3성 대장군의 맹세 II",
        "1성에서는 공격 토큰이 있는 라운드에만 출전 명령을 얻지만 3성에서는 라운드가 시작될 때마다 생성합니다. 이미 손에 들고 있다면 비용이 2씩 줄어들어 매 턴 부담 없이 덱의 유닛을 끌어낼 수 있습니다.",
      ],
    ],
    builds: [
      {
        title: "메아리치는 영혼 / 차원문 친구들",
        condition: "6성 추천 / 유물 슬롯 3개",
        stage: { star: 6, reason: "소환한 아군의 능력치가 한 라운드 동안 두 배가 됩니다. 차원문 친구들로 부른 아군도 강해지고 출전 명령을 쓰면 결집합니다." },
        priority: "consensus",
        additionalSources: [zoePost(682887), zoePost(677810), zoeSource(1, 6, 776), regional],
        adventures: ["zoe"],
        zoeEvidence: "guides",
        zoeTip: "공격 토큰이 있을 때 출전 명령으로 트린다미어 소환을 노리세요. 정찰 공격을 먼저 하고 차원문 친구들로 받은 유닛을 낸 뒤 다시 공격하세요.",
        slots: ["R0061", "R0066", "R0050"],
        tip: "차원문 친구들로 대형 아군을 보태며 전장을 지키세요. 돌풍의 정찰이 붙은 트린다미어로 공격하면서 3성 출전 명령으로 덱의 유닛을 바로 소환할 수 있습니다.",
      },
      {
        title: "화학공학 복제기 / 카멜레온의 목걸이",
        condition: "3성 추천 / 유물 슬롯 3개",
        stage: { star: 3, reason: "카멜레온의 목걸이로 트린다미어를 뽑을 확률을 높이고 화학공학 복제기로 강화 주문을 두 번 쓰세요." },
        priority: "accessible",
        slots: ["R0048", "R0028", "R0037"],
        tip: "카멜레온의 목걸이로 덱의 트린다미어 비중을 높여 두세요. 마나 보석이 6개 이상 모이면 화학공학 복제기로 용맹의 찬가가 만든 배가된 용기를 두 번 써서 공격력을 크게 키울 수 있습니다.",
      },
      {
        title: "별벼림 건틀릿 / 메아리치는 영혼 / 화학공학 복제기",
        adventures: ["zoe"],
        zoeEvidence: "video",
        condition: "10성 조이 모험",
        priority: "adventure",
        slots: ["R0082", "R0061", "R0048"],
        communitySources: [zoeSource(3, 6, 774), { title: "YouTube", url: "https://www.youtube.com/watch?v=Ub8L61cHXGs" }],
        tip: "3성부터는 라운드 시작에 출전 명령을 받습니다. 포로를 막을 아군이 충분하다면 손에 남겨 다음 라운드에 비용을 2 줄이세요. 마나 보석 6개부터는 화학공학 복제기로 출전 명령을 두 번 쓸 수 있습니다.",
      },
    ],
    powers: [
      pickPower(
        "P0074",
        "매 턴 처음으로 사용하는 카드를 복사해 출전 명령이나 대형 유닛을 두 번씩 활용할 수 있습니다.",
        true,
      ),
      pickPower(
        "P0075",
        "매 라운드 마나 보석이 늘어 트린다미어와 고비용 대형 유닛을 훨씬 빠르게 꺼낼 수 있습니다.",
        true,
      ),
      pickPower(
        "P0112",
        "매 라운드 결집해 공격 토큰을 얻으므로 2성 피의 갈망의 덱 전체 강화 효과를 자주 발동하기 좋습니다.",
        true,
      ),
      pickPower(
        "P0069",
        "덱에서 키워 소환한 공격력 5 이상 유닛과 트린다미어가 등장하자마자 최약인 적을 타격해 전장을 정리합니다.",
        true,
      ),
      pickPower(
        "P0111",
        "매 라운드 주문 마나를 회복해 주므로 3성 출전 명령을 부담 없이 매 턴 사용할 수 있습니다.",
      ),
      pickPower(
        "P0113",
        "주문 비용을 1 줄여 출전 명령과 강화 주문을 더 가볍게 돌릴 수 있습니다.",
      ),
      pickPower(
        "P0084",
        "생성된 카드 비용이 1 줄어 3성 출전 명령을 거의 부담 없이 매 라운드 사용할 수 있습니다.",
      ),
      pickPower(
        "P0107",
        "매 라운드 최강인 적을 동상에 걸리게 해 대형 아군으로 교전할 때 피해를 줄이고 안전하게 버티기 좋습니다.",
      ),
    ],
    powersNote:
      "출전 명령은 생성된 카드이자 주문이라 주문 마나·비용 감소 능력과 잘 맞지만, 침묵이나 소멸로 트린다미어의 사망 레벨 업이 막히는 구간에서는 방어·동상 계열로 시간을 버세요.",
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
