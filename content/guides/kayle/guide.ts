import { zoeSource } from "@/content/adventures/zoe-source";
import { edition } from "../edition";
import powerGlossary from "@/content/glossary/powers.generated.json";
import { sources } from "@/content/sources";
import type { PowerPick } from "../types";
import wiki from "@/content/sources/wiki/kayle.json";
import relicGuide from "@/content/sources/runeterra-relics/kayle.json";
import regional from "@/content/sources/dcinside/680512.json";

const glossary = powerGlossary as Record<string, { name: string; effect: string; rarity: string }>;
const pickPower = (id: string, note: string, core = false): PowerPick => {
  const entry = glossary[id];
  return { id, name: entry?.name ?? id, effect: entry?.effect ?? "", rarity: entry?.rarity as PowerPick["rarity"], note, ...(core ? { core: true } : {}) };
};

export default edition(
  {
    revision: { version: "1.2.2", patch: "7.12", reviewedAt: "2026-12-28" },
    overview: {
      headline: "강화된 유닛을 여럿 보내세요",
      intro: "공격력이 오른 아군으로 공격을 반복해 손에 있는 케일을 키우세요.",
      win: "라운드 시작 시 케일의 공격력이 11 이상이면 레벨 업합니다. 레벨 업하면 압도를 얻고 모든 아군에게 +1|+1을 부여하며 공격력이 16에 닿으면 추가 공격까지 얻어 승부를 끝내기 좋습니다.",
    },
    tactics: [
      [
        "첫 손패",
        "소환 시 보석을 주는 1비용 베푸는 자와 강화를 건 주문을 돌려받을 수 있는 2비용 희생하는 학자를 우선 남기세요. 아군에게 +1|+1을 주면서 적을 기절시키는 집중 주문 방호의 도약도 초반 전장 강화와 수비에 유용합니다.",
      ],
      [
        "모험 중 선택",
        "기본 공격력만 높은 유닛보다는 주문이나 효과로 능력치를 올릴 수 있는 카드를 고르세요.",
      ],
    ],
    growth: [
      [
        "2성 신성한 중재",
        "시작 마나가 1 늘어 초반 강화 유닛 전개와 5비용 케일 소환이 한 라운드 빨라집니다. 라운드 시작마다 손에 타곤의 축복이 들어오고 이미 손에 있으면 비용이 1씩 줄어 전장 강화 수단이 끊기지 않습니다.",
      ],
      [
        "3성 축복 공유 II",
        "전장 아군에게 능력치를 부여할 때 손패 아군이 받는 수치가 +1|+0 고정에서 부여한 능력치와 같아집니다. 체력까지 함께 옮겨가고 큰 강화 주문 한 번으로 손의 케일과 아군을 한꺼번에 키울 수 있습니다.",
      ],
    ],
    builds: [
      {
        title: "비밀 기술 / 정지 명령",
        condition: "6성 추천 / 유물 슬롯 3개",
        stage: { star: 6, reason: "케일의 공격력이 10 이상일 때 내면 모든 적을 타격합니다. 비밀 기술로 강화 주문의 효과를 두 배로 늘려 공격력을 먼저 올리세요." },
        priority: "general",
        slots: ["R0085", "R0108", "R0080"],
        tip: "비밀 기술로 주문 강화 수치를 두 배로 늘린 뒤 여러 아군에게 나눠 공격력을 올려 주세요. 내면의 야수의 압도와 정지 명령의 자유 공격이 더해지면 적 넥서스까지 그대로 뚫어 낼 수 있습니다.",
      },
      {
        title: "비밀 기술 / 용맹의 찬가",
        condition: "유물 슬롯 3개",
        priority: "general",
        slots: ["R0085", "R0037", "R0048"],
        tip: "케일이 어느 정도 자란 뒤 용맹의 찬가가 만든 배가된 용기를 사용하세요. 비밀 기술의 두 배 강화와 화학공학 복제기의 주문 복제가 겹치면 케일의 공격력이 단숨에 크게 뛰어오릅니다.",
      },
      {
        title: "비밀 기술 / 내면의 야수 / 칠흑의 방패",
        condition: "주문 방어막과 압도",
        priority: "consensus",
        slots: ["R0085", "R0080", "R0114"],
        communitySources: [
          regional,
          { title: relicGuide.title, url: relicGuide.url + "#build-standard-scaling-and-protection" },
        ],
        tip: "칠흑의 방패를 장착하면 소환하는 아군마다 주문 방어막을 얻습니다. 공격 전에 강화 주문을 쓰면 비밀 기술로 능력치 증가량이 두 배가 됩니다. 내면의 야수가 부여한 압도로 방어 유닛의 체력을 넘는 피해가 넥서스에 들어갑니다.",
      },
      {
        title: "사기 주사위 / Z-드라이브 시제품 / Z-드라이브 시제품",
        adventures: ["zoe"],
        condition: "10성 조이 모험",
        priority: "adventure",
        slots: ["R0115", "R0008", "R0008"],
        communitySources: [zoeSource(1, 6, 351)],
        tip: "다시 받기 7회를 지원 챔피언 피오라를 찾는 데 쓰세요. 6성 케일의 효과로 피오라가 포로를 연달아 처치하면 적 넥서스가 무적일 때도 승리할 수 있습니다.",
      },
      {
        title: "화염주문검 / 사기 주사위 / 비밀 기술",
        adventures: ["zoe"],
        zoeEvidence: "video",
        condition: "6성 케일 / 10성 조이 모험",
        priority: "adventure",
        slots: ["R0124", "R0115", "R0085"],
        communitySources: [zoeSource(3, 6, 356), { title: "YouTube", url: "https://www.youtube.com/watch?v=AcVL5OSWNcw" }],
        tip: "지원 챔피언을 다시 받아 피오라를 찾으세요. 화염주문검의 추가 마나로 피오라를 일찍 내고, 비밀 기술로 강화 주문의 효과를 두 배로 늘려 포로 네 마리를 처치하세요.",
      },
    ],
    powers: [
      pickPower("P0078", "라운드가 끝날 때마다 전장과 손에 있는 아군까지 모두 +1|+1씩 커져 케일 레벨 업 조건을 쉽게 채웁니다."),
      pickPower("P0118", "단일 대상 강화 주문이 최약인 아군에게도 적용돼 전장 강화와 손패 케일 육성 효율이 두 배로 오릅니다.", true),
      pickPower("P0112", "매 라운드 결집해 강화된 아군으로 공격을 반복하고 승부를 빠르게 굳힙니다."),
      pickPower("P0115", "케일이 레벨 업하며 얻는 압도나 생성한 키워드를 모든 아군에게 퍼뜨립니다."),
      pickPower("P0113", "타곤의 축복과 방호의 도약 같은 핵심 강화 주문 비용을 낮춰 초반부터 전장을 빠르게 키웁니다.", true),
      pickPower("P0084", "2성 능력으로 매 라운드 받는 타곤의 축복과 보석처럼 생성된 카드의 비용을 줄입니다."),
    ],
    powersNote: "기본 공격력만 높이고 강화 주문을 줄이는 선택은 손에 있는 케일을 키우는 축복 공유 흐름과 어긋나기 쉬우니 피하세요.",
    powerRefs: [sources.riotPowers],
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
