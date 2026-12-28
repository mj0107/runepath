import { zoePost, zoeSource } from "@/content/adventures/zoe-source";
import { edition } from "../edition";
import powerGlossary from "@/content/glossary/powers.generated.json";
import type { PowerPick } from "../types";
import { sources } from "@/content/sources";
import wiki from "@/content/sources/wiki/illaoi.json";
import relicGuide from "@/content/sources/runeterra-relics/illaoi.json";
import regional from "@/content/sources/dcinside/680511.json";

const powersById = powerGlossary as Record<
  string,
  { name: string; effect: string; rarity: string }
>;

const pickPower = (id: string, core = false): PowerPick => ({
  id,
  name: powersById[id]?.name ?? id,
  effect: powersById[id]?.effect ?? "",
  rarity: powersById[id]?.rarity as PowerPick["rarity"],
  note: "",
  ...(core ? { core: true } : {}),
});

export default edition(
  {
    revision: { version: "1.1.3", patch: "7.12", reviewedAt: "2026-12-28" },
    overview: {
      headline: "공격하기 전까지 촉수를 살려 두세요",
      intro:
        "아군 공격으로 촉수를 꾸준히 키운 뒤 일라오이와 함께 공격하세요. 일라오이가 최강인 촉수의 공격력을 그대로 받아 적 넥서스에 큰 피해를 넣을 수 있습니다.",
      win: "일라오이가 전장에 있는 상태에서 일라오이나 아군 촉수가 피해를 15 이상 입히면 레벨 업합니다. 레벨 업 뒤에는 촉수 소환 횟수가 1 늘고 공격 시 최강인 촉수의 체력을 모두 회복한 채 공격력과 체력을 함께 얻습니다.",
    },
    tactics: [
      [
        "첫 손패",
        "라운드 시작마다 촉수를 키워 주는 1비용 경계하는 성상과 주문 마나를 보태 주는 2비용 툴툴민달팽이를 우선 남기세요. 상황에 따라 2마나나 5마나로 촉수를 키울 수 있는 집중 주문 기도 응답도 초반 전개에 잘 맞습니다.",
      ],
      [
        "운영 주의점",
        "약한 적을 막으려고 키운 촉수를 잃으면 다음 공격도 약해집니다.",
      ],
    ],
    growth: [
      [
        "2성 영혼의 시험",
        "시작 마나가 1 늘어 4비용 일라오이와 촉수 카드를 한 라운드 빠르게 낼 수 있습니다. 매 라운드 시작마다 가장 약한 적에게 약점 노출이 걸려 촉수나 일라오이가 원하는 대상을 끌어와 안전하게 피해를 쌓기 좋습니다.",
      ],
      [
        "3성 고대신의 예언자 II",
        "아군이 공격할 때 발동하는 촉수 소환 횟수가 1회에서 3회로 세 배 늘어납니다. 공격 한 번마다 촉수가 +3|+3씩 강해져 일라오이의 피해 15 레벨 업 조건을 훨씬 빠르게 채울 수 있습니다.",
      ],
    ],
    builds: [
      {
        adventures: ["zoe"],
        zoeTip: "일라오이를 손에서 내면 촉수 소환을 2회 합니다. 포로가 일라오이를 막으면 최강인 아군 촉수가 그 포로를 타격합니다. 공격 중 레벨 업하면 결집으로 한 번 더 공격하세요.",
        title: "혹독한 가르침 / 크라운가드 유산",
        condition: "유물 슬롯 3개",
        priority: "general",
        additionalSources: [zoeSource(1, 6, 273)],
        slots: ["R0181", "R0001", "R0079"],
        tip: "일라오이를 손에서 내면 촉수 소환을 2회 합니다. 일라오이가 방어당하면 최강인 아군 촉수가 방어 유닛을 타격합니다. 부흐루의 영혼으로 압도와 분노를 받은 촉수로 공격하면 첫 공격부터 레벨 업과 크라운가드 유산의 결집까지 이어집니다.",
      },
      {
        title: "돌풍 / 크라운가드 유산",
        condition: "유물 슬롯 3개",
        priority: "general",
        slots: ["R0050", "R0001", "R0059"],
        tip: "죽음의 항거로 공격 중 생존을 보장한 채 돌풍의 정찰로 촉수를 한 라운드에 두 번 키우세요. 곧바로 레벨 업해 크라운가드 유산의 결집 공격으로 마무리하면 됩니다.",
      },
      {
        title: "기동대의 명령 / 부흐루의 영혼 / 칠흑의 방패",
        adventures: ["zoe"],
        zoeEvidence: "guide",
        condition: "10성 조이 모험",
        priority: "adventure",
        slots: ["R0164", "R0079", "R0114"],
        communitySources: [zoePost(682887), zoeSource(1, 6, 272)],
        tip: "공격 토큰이 있는 라운드에 정찰을 얻은 아군만 먼저 보내 촉수를 키우세요. 두 번째 공격에 일라오이와 촉수를 함께 보내 압도로 포로를 뚫으세요.",
      },
    ],
    powers: [
      pickPower("P0112", true),
      pickPower("P0071", true),
      pickPower("P0074"),
      pickPower("P0075"),
      pickPower("P0064"),
      pickPower("P0111"),
      pickPower("P0069"),
    ],
    powersNote:
      "매 라운드 공격 시 촉수 소환을 발동하는 지배와, 키운 촉수의 피해를 적 넥서스로 밀어 넣는 파괴를 최우선으로 고르세요. 부흐루의 영혼으로 이미 압도를 챙긴 빌드라면 파괴의 우선순위는 낮아집니다.",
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
