import { zoePost, zoeSource } from "@/content/adventures/zoe-source";
import { edition } from "../edition";
import powerGlossary from "@/content/glossary/powers.generated.json";
import type { PowerPick } from "../types";
import { sources } from "@/content/sources";
import wiki from "@/content/sources/wiki/yasuo.json";
import relicGuide from "@/content/sources/runeterra-relics/yasuo.json";
import regional from "@/content/sources/dcinside/680509.json";

const glossary = powerGlossary as Record<string, { name: string; effect: string; rarity: string }>;
const pickPower = (id: string, note: string, core = false): PowerPick => {
  const entry = glossary[id];
  return { id, name: entry?.name ?? id, effect: entry?.effect ?? "", rarity: entry?.rarity as PowerPick["rarity"], note, ...(core ? { core: true } : {}) };
};

export default edition(
  {
    revision: { version: "1.2.4", patch: "7.12", reviewedAt: "2026-12-28" },
    overview: {
      headline: "야스오를 낸 뒤 기절을 이어 가세요",
      intro:
        "라운드 시작 기절에 맞춰 야스오를 미리 전개하고 남은 적을 주문으로 묶으세요.",
      win: "유닛 다섯 이상을 기절시키거나 귀환시키면 야스오가 레벨 업합니다. 레벨 업하면 기절이나 귀환이 발동할 때마다 피해 2 대신 야스오가 직접 타격해 적을 바로 처치하기 쉬워집니다.",
    },
    tactics: [
      [
        "첫 손패",
        "나보리 척후병과 솔방울탄 묘목으로 초반 공격과 방어를 버티며 2성 타격 강화를 쌓으세요. 강철 폭풍은 2비용 신속 주문이라 공격력이 높은 적 유닛을 기절로 막아내고 레벨 업 횟수를 채우기 좋습니다.",
      ],
      [
        "운영 주의점",
        "레벨 업까지 한 번 남았다면 상대가 유닛을 더 전개할 때까지 기다렸다가 레벨 업과 함께 적 전장을 정리하세요.",
      ],
    ],
    growth: [
      [
        "2성 쉴 틈 없이",
        "시작 마나가 1 늘어나 야스오 소환이 앞당겨지고 아군이 타격할 때마다 공격력이 +1|+0씩 영구히 오릅니다. 레벨 업한 야스오가 기절한 적을 타격할 때도 공격력이 계속 쌓여 중후반 화력이 커집니다.",
      ],
      [
        "3성 바람을 따라 II",
        "1성에서는 공격 토큰이 있는 라운드에만 최강인 적을 기절시키지만 3성에서는 매 라운드 시작마다 발동합니다. 방어 라운드에도 상대의 가장 강한 유닛을 자동으로 묶어 두고 야스오의 타격까지 바로 연결할 수 있습니다.",
      ],
    ],
    builds: [
      {
        title: "야스오의 바람검 / 메아리치는 영혼",
        condition: "유물 슬롯 3개",
        priority: "general",
        slots: ["R0103", "R0061", "R0031"],
        tip: "야스오의 바람검 시작 마나로 야스오를 일찍 소환하고 메아리치는 영혼으로 비용이 줄어든 강철 폭풍을 자주 뽑아 기절 횟수를 채우세요. 레벨 업하는 순간 폭풍의 검 전체 기절이 터져 적 전장을 한 번에 정리할 수 있습니다.",
      },
      {
        title: "만년서리 / 수호 천사",
        condition: "유물 슬롯 3개",
        priority: "accessible",
        slots: ["R0018", "R0007", "R0031"],
        tip: "만년서리의 소환 시 기절로 레벨 업 횟수를 채우면 폭풍의 검 전체 기절이 바로 이어집니다. 야스오가 쓰러져도 수호 천사로 부활하면서 만년서리의 기절이 한 번 더 발동합니다.",
      },
      {
        title: "리글의 랜턴 / 폭풍의 검",
        condition: "6성 이전 / 유물 슬롯 3개",
        stage: { star: 6, before: true, reason: "리글의 랜턴으로 여파를 쌓는 동안 야스오의 레벨 업 시점을 조절해야 합니다. 6성의 자동 귀환 때문에 레벨 업이 앞당겨지면 쓰기 어렵습니다." },
        priority: "accessible",
        slots: ["R0054", "R0054", "R0031"],
        tip: "야스오를 손에 두고 여파를 쌓으세요. 공격 중에 신속 주문으로 마지막 기절 조건을 채우면 폭풍의 검이 적 전체를 기절시키고 야스오가 타격할 때마다 여파가 발동합니다.",
      },
      {
        title: "말썽꾼의 플룻 / 야스오의 바람검 / 메아리치는 영혼",
        condition: "6성 추천 / 유물 슬롯 3개",
        stage: { star: 6, reason: "라운드가 끝날 때 기절한 적이 귀환합니다. 야스오가 그 적에게 피해를 줄 때 말썽꾼의 플룻으로 독버섯을 심을 수 있습니다." },
        priority: "general",
        slots: ["R0136", "R0103", "R0061"],
        tip: "야스오의 바람검으로 시작 마나를 늘려 야스오를 일찍 내세요. 메아리치는 영혼으로 강철 폭풍의 비용을 줄여 매 라운드 적을 기절시키세요.",
      },
      {
        title: "폭풍의 검 / 공허 태생 껍질 / 만년서리",
        adventures: ["zoe"],
        zoeEvidence: "guide",
        condition: "10성 조이 모험",
        priority: "consensus",
        slots: ["R0031", "R0049", "R0018"],
        communitySources: [zoeSource(3, 3, 943), zoePost(680509)],
        tip: "만년서리 기절로 레벨 업을 당겨 폭풍의 검 전체 기절과 야스오 타격을 한 번에 터뜨리세요. 쓰러진 추종자에게서만 키워드를 흡수하므로 기절한 포로부터 잘라 두는 게 좋습니다.",
      },
      {
        title: "폭풍의 검 / 공허 태생 껍질 / 이글거리는 광휘",
        adventures: ["zoe"],
        zoeEvidence: "guide",
        condition: "10성 조이 모험",
        priority: "adventure",
        slots: ["R0031", "R0049", "R0123"],
        communitySources: [{ title: "RuneterraRelics", url: "https://runeterrarelics.com/champions/yasuo/#build-zoe-adventure-specialist" }],
        tip: "야스오가 레벨 업할 때 폭풍의 검이 적 전체를 기절시키니 포로가 전장에 모일 때를 노리세요. 포로가 변신하기 전에 처치하면 공허 태생 껍질로 키워드를 얻습니다.",
      },
    ],
    powers: [
      pickPower("P0064", "라운드 시작 기절로 레벨 업을 앞당기고 레벨 업 후 야스오의 타격을 매 라운드 발동시킵니다.", true),
      pickPower("P0113", "강철 폭풍 등 기절·귀환 주문의 비용을 줄여 한 라운드에 여러 번 묶기 좋습니다.", true),
      pickPower("P0107", "붙잡아!가 없을 때 매 라운드 최강인 적을 동상에 걸리게 해 안정적으로 방어합니다."),
      pickPower("P0111", "라운드 시작마다 주문 마나를 채워 기절 주문과 방어 주문을 꾸준히 사용할 수 있습니다."),
      pickPower("P0112", "기절로 적의 방어를 비운 뒤 매 라운드 결집해 빠르게 끝내기 좋습니다."),
    ],
    powersNote: "기절·귀환 자체를 무효화하거나 전장을 좁혀 야스오 소환을 늦추는 능력은 피하세요.",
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
