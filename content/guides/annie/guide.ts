import { zoePost, zoeSource } from "@/content/adventures/zoe-source";
import { edition } from "../edition";
import powerGlossary from "@/content/glossary/powers.generated.json";
import { sources } from "@/content/sources";
import type { PowerPick } from "../types";
import wiki from "@/content/sources/wiki/annie.json";
import relicGuide from "@/content/sources/runeterra-relics/annie.json";
import regional from "@/content/sources/dcinside/680508.json";

const powersById = powerGlossary as Record<
  string,
  { name: string; effect: string; rarity: string }
>;

const pickPower = (id: string, note: string, core = false): PowerPick => {
  const { name, effect, rarity } = powersById[id];
  return {
    id,
    name,
    effect,
    rarity: rarity as PowerPick["rarity"],
    note,
    ...(core && { core }),
  };
};

export default edition(
  {
    revision: { version: "1.3.2", patch: "7.12", reviewedAt: "2026-12-28" },
    overview: {
      headline: "공격 스킬로 적 방어 유닛을 먼저 끊으세요",
      intro:
        "애니를 앞자리에 두고 공격 스킬 피해로 적 방어 유닛을 잡을 수 있는지 먼저 계산하세요.",
      win: "애니가 전장에 있는 상태에서 신속이나 집중 주문 또는 스킬을 6번 사용하면 레벨 업하고 손에 티버 1장을 생성합니다. 레벨 업하면 공격 스킬 피해가 3으로 오르고 방어 유닛을 기절시킵니다.",
    },
    tactics: [
      [
        "첫 손패",
        "공격 스킬로 애니의 레벨 업 조건을 함께 채워 주는 군단 파괴 공작원과 방어 유닛 둘을 한 번에 깔아 주는 집거미를 우선 남기세요. 뜨거운 붕괴는 피해 1이라도 주면 대형 적을 처치할 수 있어 체력이 높은 상대에게 유용합니다.",
      ],
      [
        "운영 주의점",
        "애니의 공격 스킬만으로 잡히지 않는 방어 유닛은 추가 피해 주문이나 책략으로 먼저 마무리하세요. 방어 유닛이 스킬 단계에서 쓰러지면 피해가 적 넥서스로 그대로 들어갑니다.",
      ],
    ],
    growth: [
      [
        "2성 재미있는 장난",
        "시작 마나가 1 늘고 매 라운드 시작 시 손에 일회용 책략 1장이 생깁니다. 매 라운드 기절과 피해 수단이 보충돼 애니의 레벨 업과 공격 각을 잡기 훨씬 쉬워집니다.",
      ],
      [
        "3성 방화광 II",
        "주문과 스킬의 추가 피해가 1에서 2로 늘어납니다. 1비용 애니의 공격 스킬과 책략의 피해량이 크게 올라 저비용 카드만으로도 적 유닛을 깔끔하게 정리합니다.",
      ],
    ],
    acquisition: "디시 녹서스 공략과 RuneterraRelics 모두 원턴킬 조합을 추천합니다. 소용돌이 칼날 조합은 레딧에서 제안한 빌드입니다.",
    builds: [
      {
        title: "충격과 공포 / 폭풍의 검 / 크라운가드 유산",
        condition: "6성 원턴킬",
        priority: "consensus",
        slots: ["R0100", "R0031", "R0001"],
        communitySources: [
          regional,
          { title: relicGuide.title, url: relicGuide.url + "#build-c6-first-turn-kill-aggro" },
        ],
        tip: "애니와 비용 1인 아군을 함께 공격에 보내세요. 충격과 공포로 공격 스킬이 늘어나고 6성 효과로 각 스킬이 두 번씩 발동합니다. 전투 중 애니가 레벨 업하면 폭풍의 검으로 모든 적이 기절하고 크라운가드 유산으로 결집합니다. 두 번째 공격으로 넥서스를 마무리하세요.",
      },
      {
        title: "운명의 덱 / 이글거리는 광휘",
        condition: "6성 컨트롤",
        stage: { star: 6, reason: "공격 전에 운명의 덱으로 얻은 주문을 써서 적을 약화시키세요. 공격할 때는 아군의 스킬이 두 번 발동합니다." },
        priority: "general",
        slots: ["R0134", "R0123", "R0144"],
        tip: "이글거리는 광휘로 비용이 줄어든 주문을 쓰면서 카드를 뽑으세요. 적이 많으면 만능 카드에서 레드 카드를 고르고 체력이 높은 적은 정서적 지원 곰으로 강화한 티버로 막으세요.",
      },
      {
        title: "충격과 공포 / 대형 화기 / 속삭임",
        condition: "6성 번 딜",
        priority: "general",
        slots: ["R0100", "R0111", "R0137"],
        communitySources: [regional],
        tip: "공격하기 전에 책략으로 적을 기절시키세요. 속삭임은 기절한 적 하나당 스킬 피해를 1씩 늘립니다. 애니와 비용 1인 아군을 함께 보내면 충격과 공포로 발동하는 스킬에도 대형 화기와 속삭임의 추가 피해가 적용됩니다.",
      },
      {
        title: "대장군의 대책 / 드레드웨이 추격포 2개",
        condition: "3~4성 추천",
        priority: "accessible",
        slots: ["R0020", "R0021", "R0021"],
        communitySources: [regional],
        tip: "애니를 소환하면 드레드웨이 추격포 두 개로 경고 사격 4장을 얻습니다. 다음 라운드에 대장군의 대책으로 받은 복사본을 뜨거운 붕괴로 쓰세요. 애니가 먼저 쓰러지면 복사본을 소환해 경고 사격을 보충하세요.",
      },
      {
        title: "운명의 덱 / 이글거리는 광휘 / 메아리치는 영혼",
        adventures: ["zoe"],
        zoeEvidence: "guide",
        condition: "10성 조이 광역 피해",
        priority: "adventure",
        slots: ["R0134", "R0123", "R0061"],
        communitySources: [zoePost(682887), zoeSource(4, 6, 80, 81), regional],
        tip: "상점에서 다른 주문을 빼 만능 카드 강화 확률을 높이고, 체력이 높은 적에게 뜨거운 붕괴를 건 뒤 레드 카드로 포로를 쓸어내세요.",
      },
      {
        title: "메아리치는 영혼 / 쌍둥이 용사냥개",
        adventures: ["zoe"],
        zoeEvidence: "guide",
        condition: "10성 조이 정찰",
        priority: "adventure",
        additionalSources: [zoeSource(1, 6, 77)],
        slots: ["R0061", "R0120", "R0050"],
        tip: "첫 공격에는 애니를 비롯한 정찰 유닛만 보내 공격 토큰을 다시 얻으세요. 두 번째 공격에도 애니를 보내면 쌍둥이 용사냥개가 모든 적에게 피해를 줘 포로를 정리할 수 있습니다.",
      },
      {
        title: "수호 천사 / 굶주린 히드라 / 드레드웨이 추격포",
        adventures: ["zoe"],
        zoeEvidence: "guideVideo",
        condition: "애니 3성 / 10성 조이 재소환",
        priority: "adventure",
        slots: ["R0007", "R0016", "R0021"],
        additionalSources: [zoeSource(1, 3, 72), { title: "YouTube", url: "https://www.youtube.com/watch?v=fIecNjQbbv4" }],
        tip: "포로가 여럿 나왔을 때 애니를 소환하세요. 굶주린 히드라가 모든 적에게 피해를 1 입히고 드레드웨이 추격포가 경고 사격 2장을 만듭니다. 애니가 방어하다 쓰러지면 수호 천사의 불사로 부활해 두 효과가 다시 발동합니다.",
      },
      {
        title: "운명의 덱 / 메아리치는 영혼 / 소용돌이 칼날",
        condition: "뜨거운 붕괴",
        priority: "alternative",
        slots: ["R0134", "R0061", "R0160"],
        communitySources: [
          { title: "Reddit", url: "https://www.reddit.com/r/LegendsOfRuneterra/comments/1ypya1n/comment/19ugalu3qm6pt/" },
        ],
        tip: "메아리치는 영혼이 덱에 애니 7장을 추가합니다. 애니가 전장에 있으면 손에 든 다른 애니는 비용이 1 줄어든 뜨거운 붕괴로 바뀝니다. 처치할 적에게 뜨거운 붕괴를 먼저 쓰세요. 같은 라운드에 만능 카드에서 레드 카드를 고르거나 애니로 공격해 소용돌이 칼날을 발동하면 모든 적이 피해를 받고 지정한 적은 쓰러집니다.",
      },
    ],
    powers: [
      pickPower("P0444", "애니의 공격 스킬로 체력이 높은 방어 유닛도 전투 전에 처치할 수 있습니다."),
      pickPower(
        "P0104",
        "매 라운드 생기는 일회용 단검으로 주문·스킬 사용 횟수를 채워 애니 레벨 업을 앞당기고, 별의 힘 추가 피해와 겹쳐 저비용 정리를 돕습니다.",
        true,
      ),
      pickPower(
        "P0113",
        "모험에서 새로 얻은 주문과 책략의 비용이 줄어 한 라운드에 여러 번 주문과 스킬을 이어 쓸 수 있습니다.",
        true,
      ),
      pickPower(
        "P0326",
        "모든 주문과 스킬 피해가 2 늘어 애니의 공격 스킬과 저비용 피해 주문으로 적 방어 유닛을 훨씬 쉽게 끊어 냅니다.",
        true,
      ),
      pickPower(
        "P0111",
        "매 라운드 주문 마나를 채워 줘 저비용 유닛 전개와 책략·피해 주문 사용을 함께 가져가기 수월합니다.",
      ),
      pickPower(
        "P0683",
        "작은 스킬이나 단검 피해도 최소 4로 끌어올려 체력이 높은 방어 유닛을 한 번에 정리하기 좋습니다.",
      ),
      pickPower(
        "P0223",
        "직전에 쓴 핵심 피해 주문이나 저비용 주문을 다음 라운드에 다시 쓸 수 있어 레벨 업 조건을 꾸준히 채우기 좋습니다.",
      ),
    ],
    powersNote:
      "주문과 스킬의 피해량을 직접 대체하거나, 손패가 너무 많이 차 일회용 책략을 받지 못하는 효과는 피하세요. 손이 가득 차면 매 라운드 생기는 일회용 책략이 버려집니다.",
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
