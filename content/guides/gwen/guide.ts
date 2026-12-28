import { zoePost, zoeSource } from "@/content/adventures/zoe-source";
import { edition } from "../edition";
import powerGlossary from "@/content/glossary/powers.generated.json";
import type { PowerPick } from "../types";
import { sources } from "@/content/sources";
import wiki from "@/content/sources/wiki/gwen.json";
import relicGuide from "@/content/sources/runeterra-relics/gwen.json";
import regional from "@/content/sources/dcinside/652162.json";

const powerEntries = powerGlossary as Record<
  string,
  { name: string; effect: string; rarity: string }
>;

function pickPower(id: string, note: string, core = false): PowerPick {
  const entry = powerEntries[id];
  return {
    id,
    name: entry?.name ?? id,
    effect: entry?.effect ?? "",
    rarity: entry?.rarity as PowerPick["rarity"],
    note,
    ...(core && { core: true }),
  };
}

export default edition(
  {
    revision: { version: "1.1.7", patch: "7.12", reviewedAt: "2026-12-28" },
    overview: {
      headline: "그웬을 두 번째에 놓으세요",
      intro:
        "그웬을 두 번째 자리에 두면 첫 공격자가 받는 신성 공격력 증가를 그웬도 함께 얻습니다. 공격 스킬의 흡수로 잃은 넥서스 체력까지 되찾을 수 있습니다.",
      win: "그웬이 피해를 10 이상 입히면 레벨 업합니다. 레벨 업 뒤에는 공격할 때 그웬의 공격력 2마다 적 넥서스의 체력을 1씩 흡수해 피해량과 회복량이 크게 늘어납니다.",
    },
    tactics: [
      [
        "첫 손패",
        "초반부터 신성 수치를 쌓을 1비용 활기찬 주최자와 공포를 가진 2비용 유령 집사를 우선 남기세요. 다음 라운드 공격이나 방어를 보탤 1비용 즉발 주문 묘목 던지기도 챙겨 두면 초반 전장 유지에 도움이 됩니다.",
      ],
      [
        "운영 주의점",
        "신성 유닛은 적극적으로 교환하되 그웬과 함께 공격할 한 자리는 남겨 두세요.",
      ],
    ],
    growth: [
      [
        "2성 바느질",
        "시작 마나가 1 늘어 초반 신성 유닛을 더 빠르게 전개할 수 있습니다. 가장 왼쪽 공격 유닛이 얻는 신성 공격력을 오른쪽 공격 유닛도 함께 받아 그웬을 두 번째에 배치했을 때 공격력이 크게 오릅니다.",
      ],
      [
        "3성 노랫가락 II",
        "1성에서는 공격 토큰이 없는 라운드에만 유령 악단이 나왔지만 3성에서는 매 라운드 시작마다 소환됩니다. 신성 중첩이 두 배 가까이 빨리 쌓여 그웬이 나오기 전부터 높은 공격력을 준비할 수 있습니다.",
      ],
    ],
    builds: [
      {
        title: "그림자의 사도 / 돌풍",
        condition: "6성 추천 / 유물 슬롯 3개",
        stage: { star: 6, reason: "게임 시작 시 유령 악단 넷이 나옵니다. 그림자의 사도로 그웬의 비용을 줄이면서 유령 악단이 쓰러질 때 신성을 쌓을 수 있습니다." },
        priority: "general",
        slots: ["R0060", "R0050", "R0017"],
        tip: "그림자의 사도로 신성 아군을 희생해 그웬의 비용을 줄이면서 신성 수치까지 함께 쌓으세요. 돌풍의 정찰과 루덴의 폭풍을 조합하면 한 라운드에 두 번 공격해 흡수 피해가 크게 늘어납니다.",
      },
      {
        title: "추적자의 검 / 루덴의 폭풍",
        condition: "3성 추천 / 유물 슬롯 3개",
        stage: { star: 3, reason: "추적자의 검으로 레벨 업에 필요한 피해를 먼저 쌓으면 첫 공격에서 크라운가드 유산의 결집을 노릴 수 있습니다." },
        priority: "accessible",
        slots: ["R0040", "R0017", "R0001"],
        tip: "추적자의 검의 소환 타격으로 그웬의 레벨 업을 앞당기세요. 이어서 크라운가드 유산의 결집과 루덴의 폭풍이 더해져 같은 라운드에 한 번 더 흡수 공격을 넣을 수 있습니다.",
      },
      {
        title: "그림자의 사도 / 찾아낸 행운 / 타락한 별 조각",
        adventures: ["zoe"],
        condition: "10성 조이 모험",
        priority: "adventure",
        slots: ["R0060", "R0062", "R0045"],
        communitySources: [zoeSource(2, 6, 250)],
        tip: "신성 아군을 먼저 내서 그웬의 비용을 줄이세요. 그웬을 두 번째 공격자로 놓고 오른쪽에 능력치가 높은 추종자를 두면 타락한 별 조각으로 그 추종자의 능력치와 키워드를 얻습니다.",
      },
      {
        title: "그림자의 사도 / 칠흑의 방패 / 공허 태생 껍질",
        adventures: ["zoe"],
        zoeEvidence: "guide",
        condition: "10성 조이 모험",
        priority: "adventure",
        slots: ["R0060", "R0114", "R0049"],
        communitySources: [zoePost(681152), zoeSource(1, 6, 245)],
        tip: "체력이 낮은 아군이 여럿일 때 그웬을 싸게 내세요. 포로가 챔피언으로 변하기 전에 처치해 키워드를 얻고 그웬을 두 번째 공격자로 놓아 신성 효과를 받으세요.",
      },
    ],
    powers: [
      pickPower("P0444", "레벨 업한 그웬의 공격 스킬로 적 넥서스에서 흡수하는 체력이 매번 두 배로 늘어납니다."),
      pickPower(
        "P0112",
        "매 라운드 공격할 수 있어 신성 공격력과 그웬의 흡수 스킬을 쉴 새 없이 돌릴 수 있습니다.",
        true,
      ),
      pickPower(
        "P0062",
        "그웬을 내면 하루살이 복사본이 함께 소환되어 레벨 업을 앞당기고 흡수 피해도 한 번에 크게 늘립니다.",
        true,
      ),
      pickPower(
        "P0074",
        "매 턴 처음 사용하는 유닛이나 주문을 복사해 신성 중첩과 그웬 화력을 동시에 불립니다.",
      ),
      pickPower(
        "P0075",
        "라운드마다 마나 보석이 늘어 그웬과 핵심 지원 유닛을 빠르게 전개할 수 있습니다.",
      ),
      pickPower(
        "P0111",
        "매 라운드 주문 마나를 회복해 초반 전장을 유지하고 그웬 보호 주문을 부담 없이 사용할 수 있습니다.",
      ),
      pickPower(
        "P0388",
        "모든 아군에게 신성 효과를 부여해 초반 교환만으로도 신성 수치가 가파르게 쌓입니다.",
      ),
    ],
    powersNote:
      "그웬은 공격할 때마다 신성 중첩과 흡수 스킬로 승부를 보므로, 전투 슬롯을 미리 채워 그웬이 들어갈 자리를 막는 능력은 주의하세요.",
    powerRefs: [sources.riotPowers],
  },
  {
    wiki,
    relicGuide,
    regional,
    cardSet: {
      title: "Data Dragon 카드",
      url: "https://dd.b.pvp.net/7_12_0/set6/ko_kr/data/set6-ko_kr.json",
    },
  },
);
