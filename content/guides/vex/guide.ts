import { zoePost, zoeSource } from "@/content/adventures/zoe-source";
import { edition } from "../edition";
import powerGlossary from "@/content/glossary/powers.generated.json";
import type { PowerPick } from "../types";
import { sources } from "@/content/sources";
import wiki from "@/content/sources/wiki/vex.json";
import relicGuide from "@/content/sources/runeterra-relics/vex.json";
import regional from "@/content/sources/dcinside/652163.json";

const glossary = powerGlossary as Record<string, { name: string; effect: string; rarity: string }>;
const pickPower = (id: string, note: string, core = false): PowerPick => {
  const entry = glossary[id];
  return { id, name: entry?.name ?? id, effect: entry?.effect ?? "", rarity: entry?.rarity as PowerPick["rarity"], note, ...(core ? { core: true } : {}) };
};

export default edition(
  {
    revision: { version: "1.1.6", patch: "7.12", reviewedAt: "2026-12-28" },
    overview: {
      headline: "우울을 여러 적에게 나누세요",
      intro:
        "라운드가 바뀌기 전에 적들에게 우울을 붙여 두고 가속으로 다음 공격을 약화하세요.",
      win: "우울 상태를 5번 이상 부여하면 벡스가 레벨 업합니다. 레벨 업 뒤에는 적이 우울을 얻을 때마다 한 번 더 쌓여 상대 전장을 빠르게 무력화할 수 있습니다.",
    },
    tactics: [
      [
        "첫 손패",
        "우울 요정과 기괴한 선물로 초반 방어선을 세우면서 상대 유닛에 우울을 미리 쌓으세요. 파이 던지기는 1비용 신속 주문이라 2성 이후 우울을 퍼뜨리고 위험한 페이스트리까지 챙기기 좋습니다.",
      ],
      [
        "모험 중 선택",
        "단일 대형 주문보다 여러 적에게 동시에 피해를 주는 광역 주문을 우선 챙기세요.",
      ],
    ],
    growth: [
      [
        "2성 심리적 전투",
        "시작 마나가 1 늘어나고 주문과 스킬로 적에게 입히는 피해가 우울 형태로 적용됩니다. 모든 피해 주문이 곧바로 우울 부여 수단이 되어 벡스의 레벨 업과 적 약화가 훨씬 수월해집니다.",
      ],
      [
        "3성 커지는 어둠 II",
        "1성에서는 공격 토큰이 있는 라운드에만 모든 적을 가속하지만 3성에서는 매 라운드 시작마다 발동합니다. 방어 라운드에도 우울이 한 번씩 더 쌓여 상대 공격력을 꾸준히 깎아낼 수 있습니다.",
      ],
    ],
    builds: [
      {
        title: "사기 주사위 / 대형 화기",
        condition: "유물 슬롯 3개",
        priority: "general",
        slots: ["R0115", "R0111", "R0109"],
        tip: "사기 주사위의 다시 받기로 광역 피해 능력을 찾고 얼음 무덤에서 벡스가 합류할 때까지 버티세요. 대형 화기의 추가 피해 1이 더해지면 주문 한 장으로 적 유닛 여럿에게 우울을 넓게 퍼뜨릴 수 있습니다.",
      },
      {
        title: "운명의 덱 / 이글거리는 광휘 / 대형 화기",
        adventures: ["zoe"],
        condition: "10성 조이 모험",
        priority: "adventure",
        slots: ["R0134", "R0123", "R0111"],
        communitySources: [zoeSource(3, 6, 825)],
        tip: "운명의 덱으로 추가된 만능 카드를 뽑으면 포로가 뒷줄을 채울 때까지 아껴 두세요. 레드 카드를 골라 대형 화기로 늘어난 피해만큼 모든 적 유닛에게 우울을 부여하세요.",
      },
      {
        title: "대형 화기 / 사기 주사위 / 화학공학 복제기",
        adventures: ["zoe"],
        zoeEvidence: "guide",
        condition: "10성 조이 모험",
        priority: "adventure",
        slots: ["R0111", "R0115", "R0048"],
        communitySources: [zoePost(677810)],
        tip: "다시 받기로 여러 적에게 피해를 주는 주문을 찾으세요. 마나 보석이 6개가 되면 화학공학 복제기로 주문을 복사해 포로 여럿에게 우울을 두 번 부여할 수 있습니다.",
      },
    ],
    powers: [
      pickPower("P0444", "여러 적을 한꺼번에 맞히는 주문을 고르세요. 2성부터는 늘어난 주문 피해만큼 적마다 우울을 더 쌓을 수 있습니다."),
      pickPower("P0465", "전투 외로 적이 사망하면 남은 적 전체에 우울이 퍼져 연쇄적으로 전장을 무력화할 수 있습니다.", true),
      pickPower("P0466", "우울로 인한 전투 외 사망마다 적 넥서스에 피해가 누적되어 마무리 속도가 빨라집니다.", true),
      pickPower("P0111", "매 라운드 주문 마나가 차올라 피해 주문을 끊김 없이 굴리며 우울을 쌓기 좋습니다."),
      pickPower("P0074", "2성부터는 여러 적에게 피해를 주는 주문을 그 턴의 첫 카드로 쓰면 우울을 한 번 더 부여할 수 있습니다."),
      pickPower("P0084", "파이 던지기와 단검 같은 생성 주문의 비용을 줄여 턴당 우울 부여 횟수를 늘려 줍니다."),
      pickPower("P0104", "매 라운드 생성되는 일회용 단검이 2성 이후 우울 부여 수단으로 쓰여 레벨 업을 앞당깁니다."),
      pickPower("P0083", "주문 피해가 우울로 들어가기 전에도 공격력을 추가로 깎아 방어 안정성이 높아집니다."),
      pickPower("P0584", "주문으로 적을 처치할 때마다 광역 피해가 터져 남은 적들에게 우울을 넓게 퍼뜨립니다."),
    ],
    powersNote:
      "단일 대상 고비용 주문 위주의 능력보다 저비용 피해 주문이나 전투 외 사망을 연계할 수 있는 능력을 우선 고르세요.",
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
