import { zoePost, zoeSource } from "@/content/adventures/zoe-source";
import { edition } from "../edition";
import powerGlossary from "@/content/glossary/powers.generated.json";
import type { PowerPick } from "../types";
import { sources } from "@/content/sources";
import wiki from "@/content/sources/wiki/vi.json";
import relicGuide from "@/content/sources/runeterra-relics/vi.json";
import regional from "@/content/sources/dcinside/680510.json";

const glossary = powerGlossary as Record<string, { name: string; effect: string; rarity: string }>;
const pickPower = (id: string, note: string, core = false): PowerPick => {
  const entry = glossary[id];
  return { id, name: entry?.name ?? id, effect: entry?.effect ?? "", rarity: entry?.rarity as PowerPick["rarity"], note, ...(core ? { core: true } : {}) };
};

export default edition(
  {
    revision: { version: "1.2.5", patch: "7.12", reviewedAt: "2026-12-28" },
    overview: {
      headline: "바이를 손에 두고 싼 카드부터 쓰세요",
      intro:
        "손에 든 바이의 공격력을 키운 뒤 도전자로 약한 적을 끌어내 레벨 업을 노리세요.",
      win: "바이가 한 번의 타격으로 피해를 10 이상 입히면 레벨 업합니다. 레벨 업하면 공격 중 적 유닛을 타격할 때마다 적 넥서스에도 피해를 5 입힙니다.",
    },
    tactics: [
      [
        "첫 손패",
        "열정적인 수습생으로 주문 마나를 확보하고 노련한 수사관으로 카드를 뽑아 초반 강화와 전개를 함께 챙기세요. 포로 대포는 0비용 대담한 포로 둘을 만들어 바이가 손에 있을 때 공격력을 빠르게 올리기 좋습니다.",
      ],
      [
        "운영 주의점",
        "바이보다 먼저 다른 유닛을 내 둔 상태에서 카드를 뽑으면 3성 강화가 바이 대신 그 유닛에게 들어갑니다. 바이를 키우고 싶다면 뽑기 시점을 조절하세요.",
      ],
    ],
    growth: [
      [
        "2성 필트오버의 수호자",
        "시작 마나가 1 늘어나고 게임 시작 시 비용이 2 이하인 카드 2장을 추가로 뽑습니다. 첫 라운드부터 저비용 카드를 여러 장 써서 손에 든 바이의 공격력을 올리고 1성 뽑기 강화도 바로 받을 수 있습니다.",
      ],
      [
        "3성 끈질긴 힘 II",
        "카드를 1장 뽑을 때마다 최강 아군에게 주는 강화가 1성의 +0|+1과 여파 1에서 3성의 +0|+2와 여파 2로 두 배 늘어납니다. 뽑기만 꾸준히 돌려도 아군이 튼튼해지고 공격력까지 빠르게 붙습니다.",
      ],
    ],
    builds: [
      {
        title: "정지 명령 / 관리자의 관문 부수기",
        condition: "6성 추천 / 유물 슬롯 3개",
        stage: { star: 6, reason: "손에 든 바이의 공격력이 충분히 올랐다면 관리자의 관문 부수기 두 개로 넥서스를 두 번 타격하세요." },
        priority: "general",
        slots: ["R0108", "R0038", "R0038"],
        tip: "손에서 카드를 여러 장 써서 6성 효과와 함께 바이의 공격력을 10 이상으로 키우세요. 그 상태로 소환하면 관리자의 관문 부수기 두 번의 넥서스 타격과 정지 명령의 자유 공격이 한 번에 이어집니다.",
      },
      {
        title: "이글거리는 광휘 / 바위의 위력",
        adventures: ["zoe"],
        zoeEvidence: "guideVideo",
        condition: "10성 조이 모험",
        priority: "adventure",
        additionalSources: [zoeSource(1, 3, 842), { title: "YouTube", url: "https://www.youtube.com/watch?v=St_ILUD4Iy0" }],
        slots: ["R0123", "R0091", "R0082"],
        tip: "이글거리는 광휘가 강화한 주문을 먼저 써서 손패를 보충하세요. 바위의 위력으로 위엄을 얻은 바이는 체력으로 타격하니 도전할 적을 고를 때 체력을 확인하세요.",
      },
      {
        title: "별벼림 건틀릿 / 빛나는 구 / 바위의 위력",
        condition: "6성 이전 / 유물 슬롯 3개",
        stage: { star: 6, before: true, reason: "공격력이 오르기를 기다리는 대신 바위의 위력으로 위엄을 부여해 체력만큼 피해를 입히세요." },
        priority: "general",
        slots: ["R0082", "R0026", "R0091"],
        tip: "빛나는 구와 바위의 위력으로 바이의 체력을 높이면 별벼림 건틀릿의 거대 조건을 채울 수 있습니다. 체력이 높을 때 도전자로 약한 적부터 끌어내세요.",
      },
      {
        title: "정지 명령 / 심판의 저울 / 화염주문검",
        adventures: ["zoe"],
        condition: "10성 조이 모험",
        priority: "adventure",
        slots: ["R0108", "R0127", "R0124"],
        communitySources: [zoeSource(2, 5, 844)],
        tip: "화염주문검은 바이에게 시작 마나를 주지 않지만 전투에서 이길 때마다 공격력을 1 올려 줍니다. 공격력이 10 이상일 때 바이를 내면 최약인 적을 타격하고 최강인 적에게 자유 공격을 걸 수 있습니다.",
      },
      {
        title: "정지 명령 / 죽음의 항거 / 심판의 저울",
        adventures: ["zoe"],
        zoeEvidence: "guide",
        condition: "10성 조이 모험",
        priority: "adventure",
        slots: ["R0108", "R0059", "R0127"],
        communitySources: [zoePost(682887)],
        tip: "손에서 바이의 공격력을 10까지 키운 뒤 내세요. 심판의 저울로 최약인 적을 타격하고 정지 명령으로 최강인 적을 자유 공격하는 동안에는 피해를 받지 않습니다.",
      },
    ],
    powers: [
      pickPower(
        "P0087",
        "카드를 뽑을 때마다 아군 전체 공격력이 올라 바이의 별 능력과 가장 잘 맞습니다.",
        true,
      ),
      pickPower(
        "P0105",
        "매 라운드 일회용 카드를 1장 더 뽑아 별 능력 강화를 꾸준히 발동합니다.",
        true,
      ),
      pickPower(
        "P0106",
        "매 라운드 0비용 일회용 모조품이 생겨 손에 든 바이의 공격력을 부담 없이 올릴 수 있습니다.",
      ),
      pickPower(
        "P0097",
        "게임 시작 시 카드를 2장 더 뽑아 초반부터 별 능력 강화와 전개 속도를 높입니다.",
      ),
      pickPower(
        "P0071",
        "공격력이 크게 오른 바이가 도전자로 약한 적을 끌어내도 남은 피해가 넥서스까지 넘어갑니다.",
      ),
      pickPower(
        "P0111",
        "매 라운드 주문 마나를 회복해 저비용 주문을 더 자주 써서 손에 든 바이를 키우기 좋습니다.",
      ),
      pickPower(
        "P0104",
        "매 라운드 일회용 단검을 만들어 손에 든 바이의 공격력을 꾸준히 올립니다.",
      ),
    ],
    powersNote:
      "아군을 많이 까는 능력을 고르면 3성 뽑기 강화가 바이 대신 다른 유닛에 들어갈 수 있으니 뽑기 시점을 함께 조절하세요.",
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
