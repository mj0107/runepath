import { zoePost, zoeSource } from "@/content/adventures/zoe-source";
import { edition } from "../edition";
import powerGlossary from "@/content/glossary/powers.generated.json";
import type { PowerPick } from "../types";
import { sources } from "@/content/sources";
import wiki from "@/content/sources/wiki/taliyah.json";
import relicGuide from "@/content/sources/runeterra-relics/taliyah.json";
import regional from "@/content/sources/dcinside/680513.json";

const glossary = powerGlossary as Record<string, { name: string; effect: string; rarity: string }>;
const pickPower = (id: string, note: string, core = false): PowerPick => {
  const entry = glossary[id];
  return { id, name: entry?.name ?? id, effect: entry?.effect ?? "", rarity: entry?.rarity as PowerPick["rarity"], note, ...(core ? { core: true } : {}) };
};

export default edition(
  {
    revision: { version: "1.2.2", patch: "7.12", reviewedAt: "2026-12-28" },
    overview: {
      headline: "초읽기가 끝나기 전에 복사하세요",
      intro:
        "탈리야로 완성 직전의 명소를 복제하고 깨어난 유닛과 함께 밀어붙이세요.",
      win: "명소를 다섯 개 이상 소환하면 탈리야가 레벨 업합니다. 레벨 업 뒤에는 공격할 때마다 방어 유닛에게 피해를 2씩 세 번 입히며 방어 유닛이 사라지면 남은 피해가 적 넥서스로 바로 들어갑니다.",
    },
    tactics: [
      [
        "첫 손패",
        "바위타기 명수는 파도치는 사막을 함께 소환해 명소 횟수와 초반 화력을 동시에 채워 줍니다. 태엽 장치 관리자나 상상의 가능성까지 잡히면 잠든 바위곰의 초읽기를 앞당겨 빠르게 전장을 키울 수 있습니다.",
      ],
      [
        "운영 주의점",
        "전장이 가득 차 있으면 탈리야로 명소를 복제해도 소멸합니다. 복제할 빈자리가 없다면 먼저 아군 유닛을 교환해 공간을 비우세요.",
      ],
    ],
    growth: [
      [
        "2성 재생한 돌",
        "시작 마나가 1 늘어나고 아군 명소가 파괴될 때마다 모든 아군이 +1|+0을 얻습니다. 초읽기가 끝난 명소가 깨어날 때마다 공격력이 꾸준히 쌓여 초반부터 압박하기 좋습니다.",
      ],
      [
        "3성 바위곰아, 좋은 아침 II",
        "1성의 잠든 바위곰 소환에 더해 모든 아군이 +1|+1과 압도 효과를 상시로 얻습니다. 별도 유물 없이도 모든 유닛이 방어를 뚫고 적 넥서스에 피해를 줄 수 있어 결정력이 크게 올라갑니다.",
      ],
    ],
    builds: [
      {
        title: "별벼림 건틀릿 / 빛나는 구 / 얼음 무덤",
        condition: "시작 마나 추가",
        priority: "consensus",
        slots: ["R0082", "R0026", "R0109"],
        communitySources: [
          regional,
          { title: relicGuide.title, url: relicGuide.url + "#build-titanic-ramp" },
        ],
        tip: "빛나는 구로 탈리야의 체력을 높여 별벼림 건틀릿의 거대 조건을 채우세요. 시작 마나가 늘어나니 폭풍조각 첨탑의 초읽기가 끝나기 전에 탈리야를 내서 첨탑을 복제하기가 한결 쉽습니다.",
      },
      {
        title: "얼음 무덤 / 루덴의 폭풍",
        condition: "유물 슬롯 3개",
        priority: "general",
        slots: ["R0109", "R0017", "R0017"],
        tip: "얼음 무덤이 만들어 주는 폭풍조각 첨탑을 복제하거나 깨워 탈리야를 둘로 늘리세요. 레벨 업한 탈리야가 공격하면 바위 엮기 투사체마다 루덴의 폭풍 두 개의 추가 피해가 모두 들어갑니다.",
      },
      {
        title: "얼음 무덤 / 장전된 화약",
        condition: "유물 슬롯 3개",
        priority: "general",
        slots: ["R0109", "R0065", "R0104"],
        tip: "스웨인의 까마귀 군대의 시작 피해로 약탈을 켜면 장전된 화약 덕분에 탈리야를 3비용으로 일찍 낼 수 있습니다. 얼음 무덤이나 잠든 명소의 초읽기가 끝나기 전에 탈리야로 바로 복제해 전장을 넓히세요.",
      },
      {
        title: "얼음 무덤 / 그림자의 사도 / 폭풍의 검",
        adventures: ["zoe"],
        condition: "10성 조이 모험",
        priority: "adventure",
        slots: ["R0109", "R0060", "R0031"],
        communitySources: [zoeSource(2, 6, 743)],
        tip: "얼음 무덤이 만든 명소도 탈리야의 레벨 업에 포함됩니다. 작은 아군을 먼저 내서 탈리야의 비용을 줄이고, 레벨 업으로 적이 모두 기절한 틈에 공격하세요.",
      },
      {
        title: "얼음 무덤 / 칠흑의 방패 / 숨겨진 고서",
        adventures: ["zoe"],
        zoeEvidence: "guide",
        condition: "10성 조이 모험",
        priority: "adventure",
        slots: ["R0109", "R0114", "R0113"],
        communitySources: [zoePost(681148)],
        tip: "얼음 무덤의 초읽기가 끝나기 전에 탈리야를 손에서 사용해 첨탑을 복사하세요. 숨겨진 고서로 회복한 주문 마나는 포로의 공격을 막는 데 쓰세요.",
      },
    ],
    powers: [
      pickPower("P0444", "레벨 업한 탈리야의 첫 투사체로 방어 유닛을 처치하면 남은 두 발이 적 넥서스에 꽂힙니다."),
      pickPower("P0075", "명소 전개와 5비용 탈리야 소환 속도를 크게 앞당깁니다.", true),
      pickPower("P0062", "탈리야를 낼 때 하루살이 복사본이 함께 나와 명소를 두 번 복제하고 화력을 배로 올립니다.", true),
      pickPower("P0067", "시작 마나를 늘려 초반부터 명소와 탈리야를 빠르게 전개합니다."),
      pickPower("P0090", "3성 압도 효과를 받는 모든 아군의 기본 능력치가 크게 올라갑니다."),
      pickPower("P0112", "매 라운드 공격해 레벨 업한 탈리야의 바위 엮기 투사체를 자주 발동합니다."),
    ],
    powersNote: "전장 칸을 차지하는 소환 능력은 탈리야로 명소를 복제할 빈자리를 막아 명소가 소멸할 수 있으니 주의하세요.",
    powerRefs: [sources.riotPowers],
  },
  {
    wiki,
    relicGuide,
    regional,
    cardSet: {
      title: "Data Dragon 카드",
      url: "https://dd.b.pvp.net/7_12_0/set4/ko_kr/data/set4-ko_kr.json",
    },
  },
);
