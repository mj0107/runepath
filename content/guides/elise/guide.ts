import { zoePost, zoeSource } from "@/content/adventures/zoe-source";
import { edition } from "../edition";
import powerGlossary from "@/content/glossary/powers.generated.json";
import type { PowerPick } from "../types";
import { sources } from "@/content/sources";
import wiki from "@/content/sources/wiki/elise.json";
import relicGuide from "@/content/sources/runeterra-relics/elise.json";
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
    revision: { version: "1.2.2", patch: "7.12", reviewedAt: "2026-12-28" },
    overview: {
      headline: "새끼거미를 공격에 계속 보내세요",
      intro:
        "아군이 공격할 때마다 어디에 있든 새끼거미들이 강해집니다. 엘리스와 새끼거미로 공격 횟수를 최대한 늘리세요.",
      win: "라운드 시작 시 엘리스 외에 아군 거미가 셋 이상 전장에 있으면 거미 여왕 엘리스로 레벨 업합니다. 레벨 업하면 다른 아군 거미들이 모두 도전자와 공포를 얻습니다.",
    },
    tactics: [
      [
        "첫 손패",
        "초반부터 공격 횟수와 거미 수를 채워 줄 1비용 새끼거미와 상대 주력 유닛을 기절시키는 주문술사를 우선 남기세요. 그림자 군도 텔스톤은 군도의 표식으로 깜짝 피해를 보태거나 영혼의 여정으로 소환 효과를 다시 쓸 수 있어 유연하게 챙기기 좋습니다.",
      ],
      [
        "운영 주의점",
        "수비할 때 새끼거미를 전부 소모하면 다음 공격 라운드의 화력이 크게 떨어집니다. 급하게 막을 유닛이 없다면 새끼거미를 아껴 두세요.",
      ],
    ],
    growth: [
      [
        "2성 거미줄의 희생양",
        "시작 마나가 1 늘고 아군이 사망한 라운드 종료 시 새끼거미 하나가 자동으로 소환됩니다. 첫 라운드부터 엘리스를 내고 교전해도 다음 라운드에 거미가 보충돼 전장이 비지 않습니다.",
      ],
      [
        "3성 거미 여왕 II",
        "공격 시 새끼거미에게 +1|+0만 주던 1성과 달리 3성에서는 아군 챔피언의 이로운 키워드까지 모두 넘겨줍니다. 엘리스에게 유물이나 아이템으로 정찰과 영혼, 압도 같은 키워드를 달아 주면 모든 새끼거미가 똑같이 받아 경기를 빠르게 끝냅니다.",
      ],
    ],
    builds: [
      {
        title: "잔인한 실험 / 공포분쇄 도끼 / 돌풍",
        condition: "3성 정찰",
        priority: "consensus",
        slots: ["R0122", "R0097", "R0050"],
        communitySources: [
          regional,
          { title: relicGuide.title, url: relicGuide.url + "#build-experimental-aggression" },
        ],
        tip: "잔인한 실험으로 엘리스가 압도와 여파를 얻습니다. 첫 공격에는 정찰 유닛만 보내 공격 토큰을 되찾으세요. 3성부터는 새끼거미도 엘리스의 키워드를 얻습니다. 두 번째 공격에도 엘리스를 보내 공포분쇄 도끼로 영혼과 여파를 한 번 더 쌓으세요.",
      },
      {
        title: "여왕의 포옹 / 돌풍",
        condition: "유물 슬롯 3개",
        priority: "general",
        additionalSources: [zoePost(682887), zoePost(677810), zoeSource(1, 6, 197)],
        adventures: ["zoe"],
        zoeEvidence: "guides",
        zoeTip: "엘리스로 먼저 정찰 공격을 한 뒤 새끼거미와 함께 다시 공격하세요. 3성부터는 새끼거미도 엘리스의 키워드를 얻어 포로가 막기 어려워집니다.",
        slots: ["R0150", "R0050", "R0061"],
        tip: "돌풍의 정찰로 엘리스를 내자마자 두 번 공격해 새끼거미 강화를 빠르게 쌓으세요. 3성 이상이면 여왕의 포옹에 붙은 영혼과 여파, 진화 키워드가 모든 새끼거미에게 옮겨가 화력이 크게 오릅니다.",
      },
      {
        title: "돌풍 / 수호자의 보주",
        condition: "유물 슬롯 3개",
        priority: "accessible",
        slots: ["R0050", "R0052", "R0025"],
        tip: "돌풍으로 덱에 돌아간 엘리스를 매 라운드 다시 내면서 수호자의 보주로 덱에 서사급 아이템을 쌓으세요. 트롤 왕의 왕관으로 아군 전체에 압도가 붙어 능력치가 오른 새끼거미들이 방어 유닛을 뚫고 넥서스까지 피해를 줍니다.",
      },
      {
        title: "공포분쇄 도끼 / 돌풍 / 요들의 꿈",
        adventures: ["zoe"],
        condition: "10성 조이 모험",
        priority: "adventure",
        slots: ["R0097", "R0050", "R0096"],
        communitySources: [zoeSource(5, 6, 184, 203)],
        tip: "첫 공격에는 정찰 유닛만 보내세요. 두 번째 공격에도 엘리스를 보내면 공포분쇄 도끼가 또 발동해 새끼거미의 영혼과 여파가 한 번 더 쌓입니다.",
      },
    ],
    powers: [
      pickPower(
        "P0090",
        "엘리스의 3성 효과로 새끼거미에게 여러 키워드가 몰리므로 키워드당 능력치 상승 효과가 큽니다.",
        true,
      ),
      pickPower(
        "P0115",
        "소환한 새끼거미가 받은 키워드를 전장의 모든 아군과 나눠 필드 전체 화력이 빠르게 오릅니다.",
        true,
      ),
      pickPower(
        "P0116",
        "새끼거미를 소환할 때마다 무작위 키워드가 붙어 진화나 나눔의 힘과 함께 쓰기 좋습니다.",
        true,
      ),
      pickPower(
        "P0074",
        "매 턴 첫 카드를 복사해 엘리스나 거미 소환 주문을 한 번에 두 장씩 전개할 수 있습니다.",
      ),
      pickPower(
        "P0101",
        "게임 시작 시 2비용 유닛을 바로 불러 초반부터 공격 횟수와 거미 수를 빠르게 채웁니다.",
      ),
      pickPower(
        "P0071",
        "능력치가 커진 새끼거미가 방어 유닛에 막히지 않고 적 넥서스에 피해를 밀어 넣습니다.",
      ),
    ],
    powersNote:
      "방어할 때 새끼거미를 모두 소모하면 다음 공격 라운드 화력이 떨어지므로, 키워드를 공유하는 능력을 집었을 때는 소환한 거미를 아껴 두는 편이 유리합니다.",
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
