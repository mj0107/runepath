import { zoePost, zoeSource } from "@/content/adventures/zoe-source";
import { edition } from "../edition";
import powerGlossary from "@/content/glossary/powers.generated.json";
import type { PowerPick } from "../types";
import { sources } from "@/content/sources";
import wiki from "@/content/sources/wiki/leona.json";
import relicGuide from "@/content/sources/runeterra-relics/leona.json";
import regional from "@/content/sources/dcinside/680512.json";

const glossary = powerGlossary as Record<string, { name: string; effect: string; rarity: string }>;
const pickPower = (id: string, note: string, core = false): PowerPick => {
  const entry = glossary[id];
  return { id, name: entry?.name ?? id, effect: entry?.effect ?? "", rarity: entry?.rarity as PowerPick["rarity"], note, ...(core ? { core: true } : {}) };
};

export default edition(
  {
    revision: { version: "1.2.4", patch: "7.12", reviewedAt: "2026-12-28" },
    overview: {
      headline: "해오름 기절로 적 수비를 먼저 뚫으세요",
      intro:
        "레오나가 있을 때 해오름을 발동해 강한 적을 기절시키고 공격하세요.",
      win: "해오름 효과를 다섯 번 이상 발동하면 레오나가 레벨 업합니다. 레벨 업 뒤에는 다른 카드의 해오름이 발동할 때마다 가장 강한 적을 기절시키고 보호막까지 얻어 적 전장을 계속 묶어 둘 수 있습니다.",
    },
    tactics: [
      [
        "첫 손패",
        "1라운드 첫 카드로 바로 해오름을 켤 수 있는 1비용 솔라리 병사와 높은 체력으로 공격을 막아 내는 2비용 솔라리 방패지기를 우선 남기세요. 해오름으로 같은 카드를 한 장 더 뽑으며 아군에게 압도를 붙여 주는 3비용 집중 주문 천공의 검도 초반에 챙겨 두면 좋습니다.",
      ],
      [
        "운영 주의점",
        "라운드 첫 카드로 일반 주문을 먼저 쓰면 해오름 효과가 발동하지 않으니 주의하세요.",
      ],
    ],
    growth: [
      [
        "2성 독실함의 보상",
        "시작 마나가 1 늘어 5비용 레오나와 해오름 카드를 더 일찍 꺼낼 수 있습니다. 아군 챔피언이 레벨 업하면 비용이 0인 여명의 광채가 손에 들어와 다음 라운드에도 해오름 연계를 끊김 없이 이어 갈 수 있습니다.",
      ],
      [
        "3성 태양의 힘 II",
        "1성에서는 각 아군이 자기 해오름을 낼 때만 +1|+1을 얻지만 3성에서는 다른 카드의 해오름이 발동할 때도 모든 아군이 함께 +1|+1을 얻습니다. 해오름 카드 한 장으로 전장의 모든 아군이 함께 강해져 중반 이후 체급 차이가 크게 벌어집니다.",
      ],
    ],
    builds: [
      {
        title: "별벼림 건틀릿 / 빛나는 구",
        condition: "유물 슬롯 3개",
        priority: "general",
        slots: ["R0082", "R0026", "R0062"],
        tip: "빛나는 구의 체력 증가로 별벼림 건틀릿의 시작 마나 조건을 채워 레오나를 일찍 소환하세요. 찾아낸 행운으로 서사급 아이템이 붙은 0비용 카드를 뽑아 매 라운드 첫 카드를 해오름으로 쓰면 기절과 전체 성장이 함께 쌓입니다.",
      },
      {
        title: "메아리치는 영혼 / 찾아낸 행운",
        adventures: ["zoe"],
        zoeEvidence: "guides",
        condition: "4성 추천 / 10성 조이",
        stage: { star: 4, reason: "완성형 마공학 핵으로 매 라운드 아군을 지정하면 마나를 쓰지 않고 보호막을 줄 수 있습니다." },
        priority: "consensus",
        additionalSources: [zoeSource(1, 6, 385), zoePost(682887)],
        slots: ["R0061", "R0062", "R0125"],
        tip: "해오름 기절로 시간을 벌면서 메아리치는 영혼으로 저렴해진 챔피언 주문과 완성형 마공학 핵의 마공학 핵 업그레이드로 아군을 키우세요. 찾아낸 행운으로 뽑는 0비용 서사급 카드까지 보태면 전장 전개 속도가 한층 빨라집니다.",
      },
      {
        title: "여명의 방패 / 바위의 위력 / 찾아낸 행운",
        condition: "6성 추천 / 유물 슬롯 3개",
        stage: { star: 6, reason: "해오름이 두 번 발동해 여명의 방패로 아군의 체력을 더 많이 올릴 수 있습니다. 바위의 위력으로 위엄을 부여하면 체력이 곧 타격 피해가 됩니다." },
        priority: "general",
        slots: ["R0133", "R0091", "R0062"],
        tip: "찾아낸 행운으로 뽑은 카드의 비용이 0이 되면 다음 라운드 첫 카드로 쓰세요. 해오름으로 적을 기절시킨 뒤 체력이 높은 아군부터 공격하세요.",
      },
      {
        title: "스웨인의 까마귀 군대 / 장전된 화약 / 찾아낸 행운",
        adventures: ["zoe"],
        condition: "10성 조이 모험",
        priority: "adventure",
        slots: ["R0104", "R0065", "R0062"],
        communitySources: [zoeSource(2, 6, 379)],
        tip: "최종전 시작에는 약탈이 안 켜지므로 해오름 기절과 초반 유닛으로 적 챔피언부터 줄인 뒤, 넥서스를 쳐 비용을 낮춘 레오나로 0비용 카드를 뽑으세요.",
      },
    ],
    powers: [
      pickPower(
        "P0036",
        "매 라운드 시작 시 가장 강한 적을 기절시켜 레오나의 해오름 기절과 함께 적 수비를 계속 묶어 둡니다.",
        true,
      ),
      pickPower(
        "P0118",
        "천공의 검과 여명의 광채 같은 단일 대상 주문을 쓰면 가장 약한 아군에도 같이 적용되어 성장 속도가 배로 늘어납니다.",
        true,
      ),
      pickPower(
        "P0026",
        "라운드 첫 주문 마나를 돌려받아 해오름 주문 연계를 부담 없이 이어 갈 수 있습니다.",
      ),
      pickPower(
        "P0125",
        "레오나가 레벨 업하는 순간 모든 아군이 +2|+2를 받아 중반 전장 힘이 크게 오릅니다.",
      ),
      pickPower(
        "P0062",
        "레오나를 낼 때 하루살이 복사본이 함께 소환되어 해오름 발동 시 기절과 전체 성장이 겹쳐 터집니다.",
      ),
    ],
    powersNote:
      "해오름이 발동하려면 라운드 첫 카드가 해오름 카드여야 합니다. 일반 주문을 먼저 쓰는 능력이나 습관은 해오름 연계를 끊을 수 있으니 주의하세요.",
    powerRefs: [sources.riotPowers],
  },
  {
    wiki,
    relicGuide,
    regional,
    cardSet: {
      title: "Data Dragon 카드",
      url: "https://dd.b.pvp.net/7_12_0/set3/ko_kr/data/set3-ko_kr.json",
    },
  },
);
