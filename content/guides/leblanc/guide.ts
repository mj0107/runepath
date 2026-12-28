import { zoeSource } from "@/content/adventures/zoe-source";
import { edition } from "../edition";
import powerGlossary from "@/content/glossary/powers.generated.json";
import type { PowerPick } from "../types";
import { sources } from "@/content/sources";
import wiki from "@/content/sources/wiki/leblanc.json";
import relicGuide from "@/content/sources/runeterra-relics/leblanc.json";
import regional from "@/content/sources/dcinside/680508.json";

const glossary = powerGlossary as Record<string, { name: string; effect: string; rarity: string }>;
const pickPower = (id: string, note: string, core = false): PowerPick => {
  const entry = glossary[id];
  return { id, name: entry?.name ?? id, effect: entry?.effect ?? "", rarity: entry?.rarity as PowerPick["rarity"], note, ...(core ? { core: true } : {}) };
};

export default edition(
  {
    revision: { version: "1.1.3", patch: "7.12", reviewedAt: "2026-12-27" },
    overview: {
      headline: "복제할 때마다 타격하세요",
      intro:
        "선제공격으로 피해를 누적한 뒤 르블랑 복제본으로 남은 적을 정리하세요.",
      win: "르블랑이 전장에 있는 상태에서 피해를 15 이상 입히면 레벨 업하며 손에 거울 환영 1장을 생성합니다. 레벨 업 뒤에도 피해를 15 쌓을 때마다 거울 환영을 다시 얻거나 비용을 1 줄여 복제 공격을 계속 이어 갈 수 있습니다.",
    },
    tactics: [
      [
        "첫 손패",
        "공격 시 적 넥서스에 피해를 1 주는 1비용 군단 파괴 공작원과 방어당하면 공격력이 5까지 오르는 1비용 몸부림치는 거북룡을 우선 남기세요. 부족한 피해를 메우거나 적 방어막을 벗길 수 있는 1비용 신속 주문 단검도 초반 전투에 쓸모가 많습니다.",
      ],
      ["운영 주의점", "공격력을 보태는 주문은 상대가 방어를 정한 뒤 쓰세요."],
    ],
    growth: [
      [
        "2성 어디든, 누구든",
        "시작 마나가 1 늘어 첫 라운드부터 초반 유닛을 여럿 깔고 2라운드에 바로 르블랑을 낼 수 있습니다. 챔피언을 레벨 업시킨 뒤에는 아군이 공격할 때마다 공격 준비 상태인 하루살이 르블랑이 함께 소환되어 소환 효과와 화력이 크게 늘어납니다.",
      ],
      [
        "3성 현혹의 비수 II",
        "라운드 시작마다 손에 들어오는 일회용 예리한 결의의 비용이 1 감소에서 0으로 바뀝니다. 마나를 전혀 쓰지 않고 매 라운드 공격력을 올려 르블랑의 피해 15 레벨 업과 교전 승리를 훨씬 쉽게 챙길 수 있습니다.",
      ],
    ],
    builds: [
      {
        title: "별에게 선택받은 자 / 추적자의 검",
        condition: "유물 슬롯 3개",
        priority: "general",
        slots: ["R0058", "R0040", "R0040"],
        tip: "상대가 유닛을 전개한 뒤 르블랑을 내면 추적자의 검 두 개가 약한 적부터 타격해 레벨 업 조건을 단숨에 채웁니다. 별에게 선택받은 자로 공격력을 10 이상까지 키우면 압도와 재생, 도전자까지 붙어 2성 하루살이 르블랑 복제 공격만으로 전장을 쓸어 버립니다.",
      },
      {
        title: "추적자의 검 / 추적자의 검 / 추적자의 검",
        adventures: ["zoe"],
        condition: "10성 조이 모험",
        priority: "adventure",
        slots: ["R0040", "R0040", "R0040"],
        communitySources: [zoeSource(1, 3, 376)],
        tip: "적이 포로나 챔피언을 세운 뒤 르블랑을 내 추적자의 검 세 번 타격으로 레벨 업하고, 거울 환영으로 변신한 적을 연달아 끊으세요.",
      },
    ],
    powers: [
      pickPower(
        "P0069",
        "르블랑을 소환할 때마다 최약인 적을 타격해 레벨 업 조건을 즉시 앞당깁니다. 2성 능력으로 공격 시 하루살이 르블랑이 소환될 때도 발동해 전장을 빠르게 정리합니다.",
        true,
      ),
      pickPower(
        "P0062",
        "르블랑을 사용하면 하루살이 복사본이 함께 소환되어 추적자의 검 같은 소환 효과와 피해 15 누적 조건을 두 배로 채웁니다.",
        true,
      ),
      pickPower(
        "P0074",
        "매 턴 처음 사용하는 르블랑과 주요 주문을 그대로 복제해 소환·타격·피해 누적을 한 번에 두 배로 늘립니다.",
        true,
      ),
      pickPower(
        "P0112",
        "매 라운드 공격 토큰을 얻어 2성 능력으로 하루살이 르블랑을 매 턴 소환하며 쉴 새 없이 압박할 수 있습니다.",
      ),
      pickPower(
        "P0071",
        "공격력이 높은 르블랑과 하루살이 복제본의 피해가 적 방어 유닛을 넘어 넥서스로 그대로 이어집니다.",
      ),
      pickPower(
        "P0084",
        "레벨 업으로 손에 들어오는 거울 환영과 3성 예리한 결의 등 생성된 카드의 비용을 줄여 복제 공격과 마나 활용이 훨씬 수월해집니다.",
      ),
    ],
    powersNote:
      "아군이 6명 가득 차 있으면 하루살이 르블랑 복제본이 전장에 들어올 자리가 없어 소환되지 않습니다. 트리파르의 힘이나 안정화를 집었다면 공격 전에 자리를 1~2칸 비워 두세요.",
    powerRefs: [sources.riotPowers],
  },
  {
    wiki,
    relicGuide,
    regional,
    cardSet: {
      title: "Data Dragon 카드",
      url: "https://dd.b.pvp.net/7_12_0/set4/ko_kr/data/set4-ko_kr.json",
    },
  },
);
