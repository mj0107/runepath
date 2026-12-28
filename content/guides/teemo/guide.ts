import { zoeSource } from "@/content/adventures/zoe-source";
import { edition } from "../edition";
import powerGlossary from "@/content/glossary/powers.generated.json";
import type { PowerPick } from "../types";
import { sources } from "@/content/sources";
import wiki from "@/content/sources/wiki/teemo.json";
import relicGuide from "@/content/sources/runeterra-relics/teemo.json";
import regional from "@/content/sources/dcinside/652163.json";

const glossary = powerGlossary as Record<string, { name: string; effect: string; rarity: string }>;
const pickPower = (id: string, note: string, core = false): PowerPick => {
  const entry = glossary[id];
  return { id, name: entry?.name ?? id, effect: entry?.effect ?? "", rarity: entry?.rarity as PowerPick["rarity"], note, ...(core ? { core: true } : {}) };
};

export default edition(
  {
    revision: { version: "1.1.4", patch: "7.12", reviewedAt: "2026-12-28" },
    overview: {
      headline: "공격으로 심고 타격으로 늘리세요",
      intro:
        "티모가 없어도 저비용 유닛으로 공격해 독버섯을 심고 레벨 업한 티모로 넥서스를 타격하세요.",
      win: "적 덱에 독버섯을 15개 이상 설치하면 티모가 레벨 업합니다. 이후 넥서스를 타격할 때마다 적 덱의 독버섯 수가 두 배로 불어나 상대가 카드를 뽑으면 큰 피해를 입습니다.",
    },
    tactics: [
      [
        "첫 손패",
        "버섯 강아지는 선제공격으로 안전하게 타격하며 독버섯을 늘려 주므로 우선 남기세요. 패류학자로 저비용 주문을 챙기거나 스트레스 방어로 공격력이 높은 적 유닛의 공격력을 1로 눌러 버티는 선택도 좋습니다.",
      ],
      [
        "운영 주의점",
        "적 전장에 포착 불가 유닛이 남아 있으면 티모가 막혀 넥서스를 타격하지 못합니다. 공격 전에 그 유닛부터 처치하거나 처치용 주문을 준비하세요.",
      ],
    ],
    growth: [
      [
        "2성 재빠른 타격",
        "시작 마나가 1 늘어나고 상대가 독버섯이 묻은 카드를 뽑을 때마다 손에 즉발 주문인 일회용 독화살이 생성됩니다. 추가 마나 부담이 적어 적 덱의 독버섯을 끊임없이 늘릴 수 있습니다.",
      ],
      [
        "3성 전투 준비 완료 II",
        "아군이 공격할 때 적 덱에 심는 독버섯이 1성의 5개에서 10개로 두 배 늘어납니다. 첫 공격과 티모의 타격 한 번만으로 레벨 업 조건인 15개를 바로 채울 수 있습니다.",
      ],
    ],
    builds: [
      {
        title: "무해한 허수아비 / 메아리치는 영혼",
        condition: "유물 슬롯 3개",
        priority: "general",
        slots: ["R0121", "R0061", "R0050"],
        tip: "돌풍의 정찰로 첫 라운드부터 티모로 두 번 공격해 적 덱의 독버섯을 빠르게 불리세요. 메아리치는 영혼으로 티모를 꾸준히 다시 뽑고 무해한 허수아비의 공포 선사로 적 덱을 깎아 독버섯을 강제로 터뜨리기 좋습니다.",
      },
      {
        title: "수호자의 서약 / 별 보석",
        condition: "유물 슬롯 3개",
        priority: "general",
        slots: ["R0064", "R0043", "R0043"],
        tip: "1비용 티모를 낸 뒤 수호자의 서약으로 덱에 능력치가 두 배인 2레벨 챔피언을 섞으세요. 별 보석 두 개가 챔피언 비용을 4 줄여 주므로 뽑아 온 2레벨 챔피언들을 곧바로 쏟아낼 수 있습니다.",
      },
      {
        title: "메아리치는 영혼 / 수호자의 보주 / 수호자의 보주",
        adventures: ["zoe"],
        zoeEvidence: "guide",
        condition: "10성 조이 모험",
        priority: "adventure",
        slots: ["R0061", "R0052", "R0052"],
        communitySources: [zoeSource(1, 3, 747), { title: "RuneterraRelics", url: "https://runeterrarelics.com/champions/teemo/#build-zoe-specialized" }],
        tip: "티모를 소환할 때마다 수호자의 보주 두 개가 덱에 서사급 아이템을 붙입니다. 티모가 쓰러지면 메아리치는 영혼으로 늘어난 복사본을 다시 내세요.",
      },
    ],
    powers: [
      pickPower(
        "P0074",
        "1비용 티모를 복사해 첫 공격부터 적 덱의 독버섯을 배로 불립니다.",
        true,
      ),
      pickPower(
        "P0062",
        "티모를 낼 때 하루살이 복사본을 함께 소환해 타격 횟수와 독버섯을 빠르게 늘립니다.",
        true,
      ),
      pickPower(
        "P0112",
        "매 라운드 결집해 포착 불가인 티모로 넥서스를 연속 타격할 수 있습니다.",
        true,
      ),
      pickPower(
        "P0111",
        "라운드마다 주문 마나를 채워 2성 능력의 독화살과 저비용 주문을 부담 없이 사용합니다.",
      ),
      pickPower(
        "P0083",
        "독버섯 피해가 아니라 직격 주문·타격으로 적의 공격력을 깎아 티모와 넥서스를 지킵니다.",
      ),
      pickPower(
        "P0104",
        "매 라운드 생성되는 일회용 단검으로 적의 포착 불가 방어 유닛을 미리 정리하기 좋습니다.",
      ),
    ],
    powersNote:
      "티모 자체는 체력이 낮아 전장을 비우기 쉬우므로, 적의 포착 불가 유닛이나 제압 수단을 처리할 수 있는 주문·제거 능력을 함께 챙기면 안정적입니다.",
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
