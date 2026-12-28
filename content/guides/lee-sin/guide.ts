import { zoeSource } from "@/content/adventures/zoe-source";
import { edition } from "../edition";
import powerGlossary from "@/content/glossary/powers.generated.json";
import type { PowerPick } from "../types";
import { sources } from "@/content/sources";
import wiki from "@/content/sources/wiki/lee-sin.json";
import relicGuide from "@/content/sources/runeterra-relics/lee-sin.json";
import regional from "@/content/sources/dcinside/680509.json";

const glossary = powerGlossary as Record<string, { name: string; effect: string; rarity: string }>;
const pickPower = (id: string, note: string, core = false): PowerPick => {
  const entry = glossary[id];
  return { id, name: entry?.name ?? id, effect: entry?.effect ?? "", rarity: entry?.rarity as PowerPick["rarity"], note, ...(core ? { core: true } : {}) };
};

export default edition(
  {
    revision: { version: "1.1.4", patch: "7.12", reviewedAt: "2026-12-28" },
    overview: {
      headline: "두 번째 주문 강화를 공격에 맞추세요",
      intro:
        "한 라운드에 주문을 두 번 써서 리 신에게 도전자와 보호막, +8|+8 강화를 몰아주세요. 압도 효과가 있으면 도전한 방어 유닛을 뚫고 적 넥서스까지 큰 피해를 넣을 수 있습니다.",
      win: "주문을 8번 이상 사용하면 리 신이 레벨 업합니다. 레벨 업 뒤에는 도전으로 끌어온 적에게 용의 분노를 사용해 적 유닛과 적 넥서스를 동시에 타격할 수 있습니다.",
    },
    tactics: [
      [
        "첫 손패",
        "손의 아군 공격력을 올려 주는 1비용 영감을 주는 스승과 타격으로 손에서 가장 비싼 유닛의 비용을 1 줄여 주는 2비용 녹색숲 파수꾼을 우선 남기세요. 즉발 주문 한 장으로 일회용 공명의 일격까지 이어져 주문 2회 조건을 채우기 쉬운 음파도 초반에 유용합니다.",
      ],
      [
        "운영 주의점",
        "전장에 리 신보다 강한 아군이 있으면 3성 +8|+8 강화가 다른 유닛에게 들어가니 주의하세요.",
      ],
    ],
    growth: [
      [
        "2성 감각을 넓히시오",
        "시작 마나가 1 늘어 5비용 리 신 소환과 초반 주문 연계를 더 일찍 시작할 수 있습니다. 매 라운드 시작마다 일회용 양면의 규율이 손에 들어와 별도 주문이 모자랄 때도 한 라운드 주문 2회 조건을 꾸준히 채울 수 있습니다.",
      ],
      [
        "3성 용의 영혼 II",
        "한 라운드에 두 번째 주문을 썼을 때 최강인 아군이 받는 일시 강화가 +4|+4에서 +8|+8로 두 배 늘어납니다. 공격 라운드마다 리 신의 화력이 크게 뛰어올라 압도나 용의 분노 한 번으로 승부를 끝내기 쉬워집니다.",
      ],
    ],
    builds: [
      {
        title: "완성형 마공학 핵 / 화학공학 복제기",
        condition: "유물 슬롯 3개",
        priority: "general",
        slots: ["R0125", "R0048", "R0002"],
        tip: "완성형 마공학 핵이 매 라운드 주는 업그레이드 주문과 화학공학 복제기를 묶으면 마나 보석 6개 이후 주문 한 장만으로 두 번 사용 조건을 채웁니다. 트롤 왕의 둔기의 압도가 달린 리 신에게 +8|+8 강화를 몰아 적 넥서스를 뚫으세요.",
      },
      {
        title: "별벼림 건틀릿 / 트롤 왕의 둔기",
        condition: "유물 슬롯 3개",
        priority: "general",
        slots: ["R0082", "R0002", "R0125"],
        tip: "별벼림 건틀릿의 시작 마나와 완성형 마공학 핵의 업그레이드 주문으로 초반부터 주문 횟수를 빠르게 쌓으세요. 리 신이 공격하는 라운드에는 트롤 왕의 둔기의 압도를 살릴 수 있도록 주문 두 장 분량의 마나를 꼭 남겨 두세요.",
      },
      {
        title: "숨겨진 고서 / 내면의 야수 / 비밀 기술",
        adventures: ["zoe"],
        condition: "10성 조이 모험",
        priority: "adventure",
        slots: ["R0113", "R0080", "R0085"],
        communitySources: [zoeSource(1, 3, 378)],
        tip: "지원 챔피언을 포함해 챔피언을 내거나 레벨 업하면 숨겨진 고서가 주문 마나를 채워 줍니다. 리 신을 낸 라운드에 주문 두 장으로 공격력을 키운 뒤 도전자로 변신 챔피언부터 끌어와 압도로 뚫으세요.",
      },
    ],
    powers: [
      pickPower("P0113", "모든 주문 비용이 줄어 한 라운드 주문 2회 조건과 레벨 업 속도가 크게 빨라집니다.", true),
      pickPower("P0071", "리 신이 도전자와 +8|+8 강화로 끌어온 적을 뚫고 적 넥서스까지 큰 피해를 넣습니다.", true),
      pickPower("P0111", "매 라운드 주문 마나가 차올라 리 신 소환과 주문 연계를 여유롭게 이어 갑니다.", true),
      pickPower("P0084", "2성에서 매 라운드 생성되는 양면의 규율과 일회용 주문의 비용을 줄여 줍니다."),
      pickPower("P0114", "집중 주문을 한 번 더 사용해 주문 한 장만으로 강화 조건을 채울 수 있습니다."),
      pickPower("P0059", "주문을 연달아 쓸 때마다 적 넥서스에 누적 피해를 더합니다."),
    ],
    powersNote:
      "트롤 왕의 둔기처럼 압도 유물을 이미 장착했다면 파괴의 우선순위를 낮추고 주문술사나 마법 같은 주문 회전 능력부터 챙기세요.",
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
