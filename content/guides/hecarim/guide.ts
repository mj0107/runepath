import { zoePost, zoeSource } from "@/content/adventures/zoe-source";
import { edition } from "../edition";
import powerGlossary from "@/content/glossary/powers.generated.json";
import type { PowerPick } from "../types";
import { sources } from "@/content/sources";
import wiki from "@/content/sources/wiki/hecarim.json";
import relicGuide from "@/content/sources/runeterra-relics/hecarim.json";
import regional from "@/content/sources/dcinside/652162.json";

const powersById = powerGlossary as Record<
  string,
  { name: string; effect: string; rarity: string }
>;

function pickPower(id: string, note: string, core = false): PowerPick {
  const entry = powersById[id];
  return {
    id,
    name: entry?.name ?? id,
    effect: entry?.effect ?? "",
    rarity: entry?.rarity as PowerPick["rarity"],
    note,
    ...(core ? { core: true } : {}),
  };
}

export default edition(
  {
    revision: { version: "1.1.5", patch: "7.12", reviewedAt: "2026-12-28" },
    overview: {
      headline: "하루살이가 사라지기 전에 공격하세요",
      intro:
        "하루살이 아군으로 꾸준히 공격해 레벨 업 조건을 채우세요. 레벨 업 뒤에는 하루살이 전체 강화 효과를 앞세워 적 전장을 밀어붙이면 됩니다.",
      win: "하루살이 상태인 아군으로 일곱 번 이상 공격하면 헤카림이 레벨 업합니다. 레벨 업과 동시에 아군 넥서스에 모든 하루살이 아군에게 +3|+0을 부여하는 효과가 생겨 후반 화력이 크게 올라갑니다.",
    },
    tactics: [
      [
        "첫 손패",
        "아군이 사망할 때마다 능력치가 오르는 울부짖는 야수와 손패 아군에게 하루살이를 붙이며 비용을 1 줄여 주는 순진한 섬사람을 우선 남기세요. 사라질 하루살이를 카드로 바꿀 수 있는 신속 주문 어렴풋한 광경도 한 장 남겨 두면 패가 마르지 않습니다.",
      ],
      ["운영 주의점", "수비에 쓸 일반 유닛까지 전부 공격에 보내지 마세요."],
    ],
    growth: [
      [
        "2성 그림자의 맹습",
        "시작 마나가 1 늘어 6비용 헤카림과 초반 하루살이 전개가 한 라운드 빨라집니다. 매 라운드 시작마다 그림자의 맹습을 손에 얻고 이미 손에 있으면 비용이 1씩 줄어 공격 라운드마다 하루살이 공격 횟수를 안정적으로 채울 수 있습니다.",
      ],
      [
        "3성 파멸의 돌격 II",
        "1성에서는 공격 중인 하루살이에게만 그 라운드 동안 +1|+0을 주지만 3성에서는 어디에 있든 모든 하루살이 아군에게 영구적으로 +1|+0을 부여합니다. 공격을 거듭할수록 뒤에 나오는 유령 기수와 하루살이 복사본까지 강해져 화력이 꺾이지 않습니다.",
      ],
    ],
    builds: [
      {
        adventures: ["zoe"],
        zoeEvidence: "guide",
        zoeTip: "시작 상어 전차로 하루살이 공격을 쌓은 뒤 무적 상태로 공격하는 헤카림과 압도로 포로를 뚫고, 수비 전 남은 포로를 정리하세요.",
        title: "죽음의 항거 / 헤카림의 미늘창",
        condition: "6성 추천 / 유물 슬롯 3개",
        stage: { star: 6, reason: "라운드 첫 유닛의 하루살이 복사본이 바로 공격합니다. 헤카림을 먼저 내면 복사본도 죽음의 항거 덕분에 공격 중에는 죽지 않습니다." },
        priority: "general",
        additionalSources: [zoeSource(3, 6, 255), zoePost(682887)],
        slots: ["R0059", "R0183", "R0080"],
        tip: "헤카림의 미늘창으로 게임 시작부터 소환되는 상어 전차와 하루살이 아군을 함께 공격에 보내세요. 내면의 야수가 주는 아군 전체 압도와 죽음의 항거 덕분에 헤카림이 피해 없이 안전하게 적 넥서스를 뚫습니다.",
      },
      {
        title: "폭풍의 검 / 크라운가드 유산",
        condition: "3성 추천 / 유물 슬롯 3개",
        stage: { star: 3, reason: "하루살이 아군을 타락한 별 조각으로 흡수해 헤카림을 키우고 레벨 업 직후 결집해 다시 공격하세요." },
        priority: "accessible",
        slots: ["R0031", "R0001", "R0045"],
        tip: "공격 중 레벨 업하면 폭풍의 검의 전체 기절과 크라운가드 유산의 결집이 바로 이어집니다. 타락한 별 조각으로 어차피 사라질 하루살이를 흡수해 헤카림의 능력치를 키우세요.",
      },
    ],
    powers: [
      pickPower(
        "P0075",
        "매 라운드 마나 보석을 얻어 6비용 헤카림과 고비용 하루살이 전개를 크게 앞당깁니다.",
        true,
      ),
      pickPower(
        "P0112",
        "매 라운드 결집해 하루살이 공격 횟수를 빠르게 채우고 파멸의 돌격 강화 효과를 쌓습니다.",
        true,
      ),
      pickPower(
        "P0062",
        "헤카림을 내면 하루살이 복사본이 함께 소환되어 레벨 업과 적 넥서스 압박이 한 번에 이뤄집니다.",
        true,
      ),
      pickPower(
        "P0067",
        "게임 시작 마나를 늘려 초반 템포를 높이고 헤카림 등장 시점을 앞당깁니다.",
      ),
      pickPower(
        "P0033",
        "공격 라운드마다 가장 강한 적을 기절시켜 하루살이 아군이 안전하게 넥서스를 두드리게 돕습니다.",
      ),
      pickPower(
        "P0054",
        "하루살이를 포함한 모든 아군의 공격력을 올려 초반 화력을 보강합니다.",
      ),
    ],
    powersNote:
      "일반 유닛에게 무작정 하루살이를 붙이는 능력은 수비 병력을 잃어 버티기가 어려워지므로 피하세요. 마나와 결집으로 공격 횟수를 늘리고, 복사본과 전체 강화로 레벨 업 이후 화력을 극대화하는 조합을 우선 고르세요.",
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
