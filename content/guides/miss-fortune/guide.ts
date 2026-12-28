import { zoePost, zoeSource } from "@/content/adventures/zoe-source";
import { edition } from "../edition";
import powerGlossary from "@/content/glossary/powers.generated.json";
import type { PowerPick } from "../types";
import { sources } from "@/content/sources";
import wiki from "@/content/sources/wiki/miss-fortune.json";
import relicGuide from "@/content/sources/runeterra-relics/miss-fortune.json";
import regional from "@/content/sources/dcinside/680511.json";

const glossary = powerGlossary as Record<string, { name: string; effect: string; rarity: string }>;
const pickPower = (id: string, note: string, core = false): PowerPick => {
  const entry = glossary[id];
  return { id, name: entry?.name ?? id, effect: entry?.effect ?? "", rarity: entry?.rarity as PowerPick["rarity"], note, ...(core ? { core: true } : {}) };
};

export default edition(
  {
    revision: { version: "1.2.2", patch: "7.12", reviewedAt: "2026-12-28" },
    overview: {
      headline: "작은 공격도 빠뜨리지 마세요",
      intro:
        "미스 포츈을 안전하게 지키면서 화약 나르는 원숭이와 저비용 유닛으로 공격 횟수를 쌓는 챔피언입니다.",
      win: "미스 포츈이 소환된 상태에서 아군이 4번 공격하면 레벨 업합니다. 이후 압도를 얻고 공격 스킬이 피해 1씩 세 번으로 늘어나 적 방어선과 넥서스를 한꺼번에 깎습니다.",
    },
    tactics: [
      [
        "첫 손패",
        "공격할 때마다 적 넥서스를 깎아 주는 명사수 해적과 약탈로 3/3이 되는 톱니 갈고리단 도살자를 우선 남기세요. 2비용 신속 주문인 총알은 비를 타고는 초반 적 유닛을 정리하거나 약탈 조건을 여는 데 좋습니다.",
      ],
      [
        "운영 주의점",
        "정찰 유닛이 있다면 혼자 먼저 공격해 공격 토큰을 남겨 두세요. 이어서 나머지 아군과 함께 한 번 더 공격하면 같은 라운드에 미스 포츈의 스킬을 두 번 발동할 수 있습니다.",
      ],
    ],
    growth: [
      [
        "2성 지명 수배자",
        "시작 마나가 1 늘어 1라운드부터 1비용 유닛 둘을 펼치거나 총알은 비를 타고까지 여유 있게 쓸 수 있습니다. 아군이 공격할 때마다 유닛을 1장 뽑아 주므로 쉴 새 없이 공격해도 손패가 마르지 않습니다.",
      ],
      [
        "3성 화약 나르는 원숭이들뿐 II",
        "1성에서는 공격 토큰이 있는 라운드에만 화약 나르는 원숭이가 나오지만 3성에서는 라운드가 시작할 때마다 소환됩니다. 수비 라운드에도 무료 방어막과 넥서스 피해 수단이 생겨 초반 안정감이 크게 올라갑니다.",
      ],
    ],
    builds: [
      {
        adventures: ["zoe"],
        zoeEvidence: "guideVideo",
        zoeTip: "매 라운드 저렴해진 총알은 비를 타고와 뽑기 주문을 몰아치며, 미스 포츈 공격 스킬과 함께 라운드 종료 전에 포로부터 쓸어 버리세요.",
        title: "메아리치는 영혼 / 이글거리는 광휘",
        condition: "유물 슬롯 3개",
        priority: "consensus",
        additionalSources: [zoeSource(2, 6, 464), zoePost(682887), { title: "YouTube", url: "https://www.youtube.com/watch?v=GlL-eBqIflg" }, regional],
        slots: ["R0061", "R0123", "R0020"],
        tip: "이글거리는 광휘와 메아리치는 영혼으로 저렴한 주문을 계속 돌리세요. 대장군의 대책이 매 라운드 챔피언 주문까지 보태 주므로 공격 횟수를 쌓는 동안 적 전장을 깔끔하게 견제할 수 있습니다.",
      },
      {
        title: "대장군의 대책 / 루덴의 폭풍",
        condition: "유물 슬롯 3개",
        priority: "accessible",
        slots: ["R0020", "R0017", "R0013"],
        tip: "루덴의 폭풍으로 미스 포츈의 공격 스킬과 총알은 비를 타고 피해를 높이세요. 대천사의 지팡이와 대장군의 대책으로 매 라운드 주문을 이어 쓰면 적 방어 유닛이 전투에 들어가기 전에 정리됩니다.",
      },
      {
        title: "충격과 공포 / 장전된 화약 / 스웨인의 까마귀 군대",
        condition: "4성부터 / 초반 넥서스 공격",
        priority: "consensus",
        slots: ["R0100", "R0065", "R0104"],
        communitySources: [
          regional,
          { title: relicGuide.title, url: relicGuide.url + "#build-shock-and-awe-unit-focus" },
        ],
        tip: "스웨인의 까마귀 군대가 게임 시작 시 적 넥서스에 피해를 주면 장전된 화약의 약탈 효과로 미스 포츈의 비용이 1로 줄어듭니다. 첫 라운드에 미스 포츈과 비용 1인 아군을 내세요. 함께 공격해 충격과 공포로 넥서스를 노리세요.",
      },
    ],
    powers: [
      pickPower("P0444", "레벨 업한 미스 포츈의 공격 스킬은 세 발 모두 피해가 두 배로 늘어납니다."),
      pickPower("P0434", "전투 중 주문 및 스킬 피해가 4 늘어 공격 스킬과 총알은 비를 타고의 화력이 폭발적으로 올라갑니다.", true),
      pickPower("P0112", "매 라운드 결집해 공격 횟수를 빠르게 채우고 미스 포츈의 공격 스킬을 반복 발동합니다.", true),
      pickPower("P0001", "주문과 스킬 피해가 2 늘어 방어선 정리와 넥서스 압박이 한결 수월해집니다.", true),
      pickPower("P0063", "화약 나르는 원숭이와 저비용 유닛을 계속 소환해 넥서스 피해를 누적합니다."),
      pickPower("P0000", "방화광 II가 없을 때 무난하게 챙길 수 있는 주문 및 스킬 피해 증폭 능력입니다."),
      pickPower("P0059", "저렴한 주문을 돌릴 때마다 적 넥서스를 추가로 깎고 약탈 조건을 쉽게 엽니다."),
      pickPower("P0104", "매 라운드 일회용 단검을 생성해 약탈 조건을 열거나 잔여 체력을 마무리합니다."),
    ],
    powersNote: "주문 및 스킬 피해 증폭과 결집 계열을 최우선으로 고르고, 손패가 쉽게 마르는 고비용 주문이나 느린 성장형 능력은 피하세요.",
    powerRefs: [sources.riotPowers],
  },
  {
    wiki,
    relicGuide,
    regional,
    cardSet: {
      title: "Data Dragon 카드",
      url: "https://dd.b.pvp.net/7_12_0/set2/ko_kr/data/set2-ko_kr.json",
    },
  },
);
