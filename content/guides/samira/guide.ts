import { zoePost, zoeSource } from "@/content/adventures/zoe-source";
import { edition } from "../edition";
import powerGlossary from "@/content/glossary/powers.generated.json";
import type { PowerPick } from "../types";
import { sources } from "@/content/sources";
import wiki from "@/content/sources/wiki/samira.json";
import relicGuide from "@/content/sources/runeterra-relics/samira.json";
import regional from "@/content/sources/dcinside/680508.json";

const glossary = powerGlossary as Record<string, { name: string; effect: string; rarity: string }>;
const pickPower = (id: string, note: string, core = false): PowerPick => {
  const entry = glossary[id];
  return { id, name: entry?.name ?? id, effect: entry?.effect ?? "", rarity: entry?.rarity as PowerPick["rarity"], note, ...(core ? { core: true } : {}) };
};

export default edition(
  {
    revision: { version: "1.1.4", patch: "7.12", reviewedAt: "2026-12-28" },
    overview: {
      headline: "첫 피해 뒤에 비싼 카드를 쓰세요",
      intro:
        "적 넥서스에 먼저 피해를 입힌 뒤 비용이 줄어든 카드부터 연달아 사용해 결집을 노리세요.",
      win: "사미라가 소환된 상태에서 카드를 6장 사용하면 레벨 업하며 공격 토큰을 가진 채 라운드를 시작할 때 횟수가 초기화됩니다. 레벨 업 뒤에는 같은 방식으로 6장을 쓸 때마다 결집해 공격을 이어 갈 수 있습니다.",
    },
    tactics: [
      [
        "첫 손패",
        "스타일리쉬한 사격이나 대담한 철거공으로 첫 라운드부터 적 넥서스에 피해를 줄 수단을 확보하세요. 약탈을 켠 뒤 우아한 칼날을 내면 공포와 높은 공격력으로 초반 압박이 쉬워집니다.",
      ],
      [
        "운영 주의점",
        "공격 토큰이 남아 있는 상태에서 결집 조건을 채우면 토큰이 낭비됩니다. 카드 사용 횟수를 세어 두고 공격한 뒤에 6번째 카드를 쓰세요.",
      ],
    ],
    growth: [
      [
        "2성 스타일을 담아 적에게",
        "시작 마나가 1 늘어나고 라운드마다 세 번째 카드를 쓸 때 모든 아군이 +1|+1을 얻습니다. 저비용 카드를 여러 장 돌리는 사미라와 잘 맞아 아군 전체가 매 라운드 빠르게 강해집니다.",
      ],
      [
        "3성 현상금 획득 II",
        "라운드 첫 넥서스 피해 뒤 다음 카드의 비용 감소량이 1성의 1에서 3으로 늘어납니다. 사미라나 중반 핵심 카드를 마나 부담 없이 이어 내면서 2성의 3장 강화와 레벨 업 조건을 한꺼번에 채우기 좋습니다.",
      ],
    ],
    builds: [
      {
        title: "별에게 선택받은 자 / 완성형 마공학 핵",
        condition: "유물 슬롯 3개",
        priority: "consensus",
        additionalSources: [zoePost(682887), regional],
        adventures: ["zoe"],
        zoeEvidence: "guide",
        zoeTip: "마공학 핵 업그레이드를 사미라에게 써서 운명과 증강을 함께 발동하세요. 공격력 10을 채우면 도전자로 약한 포로를 끌어내 압도로 넥서스를 칠 수 있습니다.",
        slots: ["R0058", "R0125", "R0123"],
        tip: "완성형 마공학 핵과 이글거리는 광휘가 만들어 주는 저비용 카드로 사용 횟수를 빠르게 쌓으세요. 별에게 선택받은 자를 장착한 사미라와 다른 아군을 함께 키우기 좋습니다.",
      },
      {
        title: "스웨인의 까마귀 군대 / 장전된 화약",
        condition: "유물 슬롯 3개",
        priority: "general",
        slots: ["R0104", "R0065", "R0062"],
        tip: "스웨인의 까마귀 군대가 주는 시작 피해로 약탈이 켜지면 장전된 화약 덕분에 첫 라운드부터 사미라를 무료로 낼 수 있습니다. 찾아낸 행운으로 뽑은 0비용 카드를 바로 이어 써서 카드 사용 횟수를 채우세요.",
      },
      {
        title: "장전된 화약 / 완성형 마공학 핵 / 주문술사의 교향곡",
        adventures: ["zoe"],
        condition: "10성 조이 모험",
        priority: "adventure",
        slots: ["R0065", "R0125", "R0086"],
        communitySources: [zoeSource(2, 6, 566)],
        tip: "최종전 시작에는 약탈이 안 켜지므로 적 챔피언부터 깎아 넥서스를 친 뒤 사미라를 내고, 매 라운드 0비용 생성 주문들을 이어 결집하세요.",
      },
    ],
    powers: [
      pickPower(
        "P0111",
        "라운드마다 주문 마나를 회복해 저비용 주문을 연달아 쓰고 사미라의 카드 사용 횟수와 2성 강화 조건을 빠르게 채우기 좋습니다.",
        true,
      ),
      pickPower(
        "P0104",
        "매 라운드 일회용 단검을 얻어 적 넥서스에 첫 피해를 쉽게 주고 약탈과 카드 사용 횟수를 함께 챙길 수 있습니다.",
        true,
      ),
      pickPower(
        "P0112",
        "매 라운드 공격 토큰을 얻어 사미라의 레벨 업 조건 초기화와 초반 압박이 훨씬 수월해집니다.",
      ),
      pickPower(
        "P0074",
        "라운드마다 처음 쓰는 카드를 복사해 사미라나 핵심 저비용 카드를 두 배로 활용할 수 있습니다.",
      ),
      pickPower(
        "P0075",
        "마나 보석을 매 라운드 얻어 중반 이후 고비용 카드까지 부담 없이 이어 쓰며 결집을 노리기 좋습니다.",
      ),
    ],
    powersNote:
      "공격 토큰이 남아 있는 상태에서 결집하면 토큰이 낭비되므로 지배를 고른 경우에도 공격을 마친 뒤 6번째 카드를 사용하세요.",
    powerRefs: [sources.riotPowers],
  },
  {
    wiki,
    relicGuide,
    regional,
    cardSet: {
      title: "Data Dragon 카드",
      url: "https://dd.b.pvp.net/7_12_0/set7/ko_kr/data/set7-ko_kr.json",
    },
  },
);
