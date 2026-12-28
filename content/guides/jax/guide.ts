import { zoeSource } from "@/content/adventures/zoe-source";
import { edition } from "../edition";
import powerGlossary from "@/content/glossary/powers.generated.json";
import type { PowerPick } from "../types";
import { sources } from "@/content/sources";
import wiki from "@/content/sources/wiki/jax.json";
import relicGuide from "@/content/sources/runeterra-relics/jax.json";
import regional from "@/content/sources/dcinside/680514.json";

const glossary = powerGlossary as Record<string, { name: string; effect: string; rarity: string }>;
const pickPower = (id: string, note: string, core = false): PowerPick => {
  const entry = glossary[id];
  return { id, name: entry?.name ?? id, effect: entry?.effect ?? "", rarity: entry?.rarity as PowerPick["rarity"], note, ...(core ? { core: true } : {}) };
};

export default edition(
  {
    revision: { version: "1.1.3", patch: "7.12", reviewedAt: "2026-12-27" },
    overview: {
      headline: "공격 전에 장비를 나눠 주세요",
      intro:
        "장착한 아군을 여럿 보내 공격 강화를 받고 잭스의 레벨 업을 준비하세요.",
      win: "장비를 장착하고 공격한 아군 공격력의 합이 16 이상이 되면 잭스가 레벨 업합니다. 레벨 업 뒤에는 압도를 얻고 공격할 때마다 장착한 아군 수만큼 +1|+1을 일시 획득해 마무리 화력이 크게 올라갑니다.",
    },
    tactics: [
      [
        "첫 손패",
        "초반 공격력이 높은 1비용 피에 굶주린 약탈자와 소환 시 급조로 장비를 만드는 2비용 아이오니아의 낚시 대가를 우선 남기세요. 전투 중 능력치를 올리거나 비용 2 이하 장비를 바로 끼워 줄 수 있는 즉발 주문 받아봐!도 한 장 챙겨 두면 좋습니다.",
      ],
      [
        "운영 주의점",
        "장비가 있는 유닛이 쓰러지면 다음 공격 전에 다른 아군에게 옮기세요.",
      ],
    ],
    growth: [
      [
        "2성 가차없는 맹공",
        "시작 마나가 1 늘어 첫 라운드부터 2비용 잭스를 바로 소환해 공격할 수 있습니다. 장비를 장착한 아군이 사망할 때마다 카드를 1장 뽑아 거친 교환을 이어 가도 손패가 쉽게 마르지 않습니다.",
      ],
      [
        "3성 이케시아의 마지막 불빛 II",
        "아군이 공격할 때 얻는 능력치가 +1|+0에서 +1|+1로 올라가고 장착한 장비의 영구 공격력 증가량도 +1|+0에서 +2|+0으로 두 배가 됩니다. 체력까지 함께 늘어 생존력이 좋아지고 잭스의 공격력 합 16 레벨 업 조건도 훨씬 빨리 채워집니다.",
      ],
    ],
    powers: [
      pickPower(
        "P0112",
        "매 라운드 결집하면 별 능력의 공격 강화와 장비 영구 공격력 증가를 두 배로 쌓을 수 있어 잭스 레벨 업이 크게 빨라집니다.",
        true,
      ),
      pickPower(
        "P0071",
        "장비로 공격력이 높아진 아군들의 피해가 넥서스로 그대로 이어져 내면의 야수나 트롤 왕의 왕관 없이도 마무리하기 쉬워집니다.",
        true,
      ),
      pickPower(
        "P0389",
        "장비를 장착한 아군에게 +2|+2를 더해 초반 교전력을 높이고 공격력 합 16 레벨 업 조건도 빠르게 채웁니다.",
        true,
      ),
      pickPower(
        "P0090",
        "급조 장비와 잭스의 기본 키워드가 겹치며 아군 전체 능력치가 크게 올라갑니다.",
      ),
      pickPower(
        "P0115",
        "소환 시 급조나 유물로 얻은 압도·도전자 같은 키워드를 전장의 모든 아군에게 퍼뜨려 일괄 공격 화력을 키웁니다.",
      ),
      pickPower(
        "P0086",
        "공격력 위주로 자라는 장비 아군의 체력을 공격력에 맞춰 올려 주므로 거친 교환 뒤에도 장비를 유지하기 좋습니다.",
      ),
    ],
    powersNote:
      "잭스는 장비를 장착한 아군으로 자주 공격할 때 가장 강합니다. 매 라운드 유닛을 희생시키거나 아군을 비우는 능력은 장착한 장비를 잃기 쉬워 피하는 편이 낫습니다.",
    powerRefs: [sources.riotPowers],
    builds: [
      {
        title: "내면의 야수 / 크라운가드 유산",
        condition: "유물 슬롯 3개",
        priority: "general",
        slots: ["R0080", "R0001", "R0112"],
        tip: "살아있는 무기로 매 라운드 단련한 잭스로 첫 공격에서 바로 레벨 업을 노리세요. 크라운가드 유산의 결집과 내면의 야수의 압도가 겹치면 같은 라운드에 한 번 더 공격해 승부를 끝낼 수 있습니다.",
      },
      {
        title: "크라운가드 유산 / 로렌트가 무기 보관인",
        condition: "유물 슬롯 3개",
        priority: "accessible",
        slots: ["R0001", "R0023", "R0025"],
        tip: "로렌트가 무기 보관인의 도전자로 단단한 적 방어 유닛을 옆으로 끌어내세요. 트롤 왕의 왕관의 전체 압도와 크라운가드 유산의 결집을 묶어 남은 아군들의 피해를 적 넥서스에 꽂으면 됩니다.",
      },
      {
        title: "별에게 선택받은 자 / 완성형 마공학 핵 / 공허 태생 껍질",
        adventures: ["zoe"],
        condition: "10성 조이 모험",
        priority: "adventure",
        slots: ["R0058", "R0125", "R0049"],
        communitySources: [zoeSource(1, 3, 296)],
        tip: "매 라운드 마공학 핵 업그레이드로 잭스 공격력을 10까지 키우면서 공격하고, 교전에서 쓰러진 포로의 키워드를 흡수해 돌파하세요.",
      },
    ],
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
