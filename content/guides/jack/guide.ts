import { zoeSource } from "@/content/adventures/zoe-source";
import { edition } from "../edition";
import powerGlossary from "@/content/glossary/powers.generated.json";
import type { PowerPick } from "../types";
import { sources } from "@/content/sources";
import wiki from "@/content/sources/wiki/jack.json";
import relicGuide from "@/content/sources/runeterra-relics/jack.json";
import regional from "@/content/sources/dcinside/680511.json";

const glossary = powerGlossary as Record<string, { name: string; effect: string; rarity: string }>;
const pickPower = (id: string, note: string, core = false): PowerPick => {
  const entry = glossary[id];
  return { id, name: entry?.name ?? id, effect: entry?.effect ?? "", rarity: entry?.rarity as PowerPick["rarity"], note, ...(core ? { core: true } : {}) };
};

export default edition(
  {
    revision: { version: "1.1.3", patch: "7.12", reviewedAt: "2026-12-27" },
    overview: {
      headline: "마나를 먼저 쓴 뒤 동전을 나눠 쓰세요",
      intro: "공격 전에 마나를 여러 번 회복해 아군 전체의 공격력을 높이세요.",
      win: "한 라운드에 마나를 12 이상 사용하면 잭이 레벨 업합니다. 레벨 업 뒤에는 압도를 얻고 타격 시 동전을 2장씩 생성하며 마나를 회복할 때마다 공격력까지 함께 올라 마무리가 쉬워집니다.",
    },
    tactics: [
      [
        "첫 손패",
        "사망 시 동전을 남기는 1비용 소매치기와 마나 회복에 맞춰 공격력이 오르는 2비용 미치광이 늙은 뱁즈를 우선 남기세요. 체력이 1 남은 적을 정리하며 적 넥서스까지 긁을 수 있는 1비용 주문 혀어어어업상도 초반 마나 소비에 유용합니다.",
      ],
      [
        "운영 주의점",
        "추가 공격을 노린다면 첫 공격에서 잭이 살아남을 적을 고르세요.",
      ],
    ],
    growth: [
      [
        "2성 물고기와의 동침",
        "시작 마나가 1 늘어 잭 소환과 초반 동전 준비가 빨라집니다. 공격 토큰을 얻을 때마다 일회용 내기 결투가 손에 들어와 공격 라운드에 쓸 수단이 꾸준히 보충됩니다.",
      ],
      [
        "3성 상황을 바꾸다 II",
        "마나를 회복할 때마다 아군 전체에 +1|+0을 주는 기존 효과에 모든 적에게 광역 피해 1을 입히는 능력이 추가됩니다. 동전과 조율로 마나를 나눠 회복하면 공격 전에 적 전장을 한꺼번에 깎아내기 쉽습니다.",
      ],
    ],
    builds: [
      {
        title: "죽음의 항거 / 응축기",
        condition: "유물 슬롯 3개",
        priority: "general",
        slots: ["R0059", "R0075", "R0058"],
        tip: "죽음의 항거 덕분에 공격 중 죽지 않는 잭으로 계속 타격해 동전을 모으세요. 응축기로 유용한 아군을 복사해 두고 별에게 선택받은 자로 강화된 잭과 함께 동전을 터뜨려 3성 전체 피해로 몰아치면 됩니다.",
      },
      {
        title: "대장군의 대책 / 무덤지기의 삽",
        condition: "유물 슬롯 3개",
        priority: "accessible",
        slots: ["R0020", "R0014", "R0019"],
        tip: "광전사의 죔쇠로 피해를 버틸 때마다 잭에게 +2|+2를 쌓으세요. 동전으로 회복한 마나는 대장군의 대책 챔피언 주문과 무덤지기의 삽으로 뽑은 일회용 카드에 쏟아부으면 됩니다.",
      },
      {
        title: "별에게 선택받은 자 / 숨겨진 고서 / 죽음의 항거",
        adventures: ["zoe"],
        condition: "10성 조이 모험",
        priority: "adventure",
        slots: ["R0058", "R0113", "R0059"],
        communitySources: [zoeSource(1, 3, 279)],
        tip: "공격 중에는 잭이 피해를 입지 않으니 포로가 막아도 공격해 동전을 모으세요. 마나를 먼저 쓰고 동전으로 회복해 3성 광역 피해를 발동하세요.",
      },
    ],
    powers: [
      pickPower("P0075", "라운드마다 마나 보석이 늘어 한 라운드 마나 12 소비 조건을 빠르게 채우기 좋습니다."),
      pickPower("P0599", "주문을 사용할 때마다 일회용 복사본이 생겨 동전과 저비용 주문을 연달아 돌릴 수 있습니다."),
      pickPower("P0112", "매 라운드 결집해 2성 능력의 내기 결투를 자주 받고 잭의 타격 동전 수급을 이어 가기 좋습니다.", true),
      pickPower("P0024", "라운드 첫 주문 사용 시 비용만큼 마나를 회복해 별 능력의 공격력 증가와 광역 피해를 바로 발동시킵니다."),
      pickPower("P0111", "라운드 시작마다 주문 마나를 회복해 전투 초반부터 별 능력의 전체 공격력 증가와 광역 피해를 꾸준히 터뜨릴 수 있습니다.", true),
      pickPower("P0830", "매 라운드 손에 동전이 추가되어 원하는 타이밍에 마나 회복 효과를 나눠 발동하기 편해집니다."),
    ],
    powersNote: "마나 회복 효과를 살리려면 마나가 가득 찬 상태에서 동전을 한꺼번에 쓰지 말고, 주문이나 유닛으로 마나를 먼저 쓴 뒤 동전을 나눠 사용하세요.",
    powerRefs: [sources.riotPowers],
  },
  {
    wiki,
    relicGuide,
    regional,
    cardSet: {
      title: "Data Dragon 카드",
      url: "https://dd.b.pvp.net/7_12_0/set7/ko_kr/data/set7-ko_kr.json",
    },
  },
);
