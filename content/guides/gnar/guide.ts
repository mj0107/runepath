import { zoeSource } from "@/content/adventures/zoe-source";
import { edition } from "../edition";
import powerGlossary from "@/content/glossary/powers.generated.json";
import type { PowerPick } from "../types";
import { sources } from "@/content/sources";
import wiki from "@/content/sources/wiki/gnar.json";
import relicGuide from "@/content/sources/runeterra-relics/gnar.json";
import regional from "@/content/sources/dcinside/652163.json";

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
    revision: { version: "1.1.3", patch: "7.12", reviewedAt: "2026-12-27" },
    overview: {
      headline: "수비 라운드에도 넥서스를 노리세요",
      intro:
        "수비 라운드에도 직접 피해 수단을 아껴 뒀다가 라운드 종료 시 나르 변신과 여파 효과를 함께 발동하세요.",
      win: "라운드 종료 시 이번 라운드에 적 넥서스에 피해를 입혔다면 나르가 메가 나르로 레벨 업합니다. 변신할 때 가장 강한 적에게 약점 노출 효과를 부여해 다음 공격에서 원하는 대상을 끊기 좋습니다.",
    },
    tactics: [
      [
        "첫 손패",
        "여파로 적 넥서스를 긁을 원시 포로와 변신 조건이 나르와 같은 조그마한 도마뱀을 우선 남기세요. 수비 라운드에도 적 넥서스에 피해를 줄 수 있는 신속 주문 탐침용 막대기도 한 장 챙겨 두면 좋습니다.",
      ],
      [
        "운영 주의점",
        "직접 피해 수단을 한 라운드에 몰아 쓰면 다음 라운드에 여파 효과를 발동하기 어렵습니다.",
      ],
    ],
    growth: [
      [
        "2성 내면의 맹수",
        "시작 마나가 1 늘어 초반부터 유닛과 주문을 함께 펼치기 편해집니다. 매 라운드 시작 시 비용이 2인 쿵쾅을 손에 얻고 이미 손에 있으면 비용이 1씩 줄어 적의 움직임을 묶어 두기 좋습니다.",
      ],
      [
        "3성 격분 II",
        "적 넥서스에 피해를 준 라운드 종료 시 아군에게 부여되는 여파 효과가 1에서 2로 늘어납니다. 공격할 때마다 적 넥서스에 들어가는 추가 피해가 두 배가 되어 라운드 종료 조건을 이어 가기 한결 수월합니다.",
      ],
    ],
    builds: [
      {
        title: "스웨인의 까마귀 군대 / 장전된 화약",
        condition: "유물 슬롯 3개",
        priority: "general",
        slots: ["R0104", "R0065", "R0130"],
        tip: "스웨인의 까마귀 군대의 시작 피해로 첫 라운드부터 약탈 조건이 바로 채워집니다. 장전된 화약으로 비용이 2 줄어든 나르를 첫 라운드부터 내고 레벨 업 뒤 데마시아의 수호자 효과까지 이어 가세요.",
      },
      {
        title: "대장군의 대책 / 대천사의 지팡이",
        condition: "유물 슬롯 3개",
        priority: "accessible",
        slots: ["R0020", "R0013", "R0008"],
        tip: "대천사의 지팡이로 회복한 주문 마나로 대장군의 대책 챔피언 주문을 매 라운드 활용하세요. Z-드라이브 시제품의 다시 받기는 저비용 적 넥서스 피해 능력을 찾는 데 쓰면 좋습니다.",
      },
      {
        title: "데마시아의 수호자 / 완성형 마공학 핵 / 화학공학 복제기",
        adventures: ["zoe"],
        condition: "10성 조이 모험",
        priority: "adventure",
        slots: ["R0130", "R0125", "R0048"],
        communitySources: [zoeSource(1, 3, 243)],
        tip: "마공학 핵 업그레이드로 나르를 키우고 탐침용 막대기로 적 넥서스에 피해를 주세요. 나르가 레벨 업하면 데마시아의 수호자로 다음 챔피언을 확보합니다.",
      },
    ],
    powers: [
      pickPower(
        "P0104",
        "매 라운드 일회용 단검을 얻어 수비 라운드에도 손쉽게 적 넥서스 피해 조건을 채울 수 있습니다.",
        true,
      ),
      pickPower(
        "P0063",
        "유닛을 소환하기만 해도 적 넥서스에 피해를 줘 변신과 격분 발동이 안정적으로 이어집니다.",
        true,
      ),
      pickPower(
        "P0059",
        "매 라운드 손에 들어오는 쿵쾅 같은 주문만 써도 적 넥서스 피해 조건이 충족됩니다.",
      ),
      pickPower(
        "P0688",
        "공격할 때마다 적 넥서스에 피해를 더해 라운드 종료 조건을 꾸준히 유지하기 좋습니다.",
      ),
    ],
    powersNote:
      "단순히 공격력만 올려 주는 능력보다 수비 라운드에도 적 넥서스에 피해를 줄 수 있는 능력을 우선 고르세요.",
    powerRefs: [sources.riotPowers],
  },
  {
    wiki,
    relicGuide,
    regional,
    cardSet: {
      title: "Data Dragon 카드",
      url: "https://dd.b.pvp.net/7_12_0/set5/ko_kr/data/set5-ko_kr.json",
    },
  },
);
