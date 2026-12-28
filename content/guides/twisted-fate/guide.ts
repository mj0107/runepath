import { zoePost, zoeSource } from "@/content/adventures/zoe-source";
import { edition } from "../edition";
import powerGlossary from "@/content/glossary/powers.generated.json";
import type { PowerPick } from "../types";
import { sources } from "@/content/sources";
import wiki from "@/content/sources/wiki/twisted-fate.json";
import relicGuide from "@/content/sources/runeterra-relics/twisted-fate.json";
import regional from "@/content/sources/dcinside/680511.json";

const glossary = powerGlossary as Record<string, { name: string; effect: string; rarity: string }>;
const pickPower = (id: string, note: string, core = false): PowerPick => {
  const entry = glossary[id];
  return { id, name: entry?.name ?? id, effect: entry?.effect ?? "", rarity: entry?.rarity as PowerPick["rarity"], note, ...(core ? { core: true } : {}) };
};

export default edition(
  {
    revision: { version: "1.1.5", patch: "7.12", reviewedAt: "2026-12-28" },
    overview: {
      headline: "세 번째 카드까지 마나를 남기세요",
      intro:
        "저비용 카드를 이어 쓰고 트위스티드 페이트가 전장에 나온 뒤 뽑기에 집중하세요.",
      win: "트위스티드 페이트가 소환된 상태에서 카드를 9장 뽑으면 레벨 업합니다. 레벨 업하면 매 라운드 처음 세 번 카드를 쓸 때마다 운명 카드가 자동으로 발동합니다.",
    },
    tactics: [
      [
        "첫 손패",
        "1비용 당구 사기꾼을 먼저 내 다음 라운드 추가 뽑기를 준비하고 총알은 비를 타고로 적 초반 유닛과 넥서스를 함께 건드리세요. 약탈 조건을 맞출 수 있다면 암상인을 남겨 카드를 슬쩍하며 손패를 불리기 좋습니다.",
      ],
      [
        "운영 주의점",
        "손패가 가득 차면 새로 생성되는 만능 카드와 추가 뽑기가 모두 사라집니다. 카드를 뽑기 전에 손패 칸수를 먼저 확인하세요.",
      ],
    ],
    growth: [
      [
        "2성 뽑기 운",
        "시작 마나가 1 늘어나고 라운드마다 첫 번째 이후에 뽑는 카드의 비용이 그 라운드에 1 줄어듭니다. 뽑기 수단만 이어지면 한 라운드에 여러 장을 몰아 쓰기가 훨씬 쉬워집니다.",
      ],
      [
        "3성 만능 카드 II",
        "1성에서도 세 번째 카드마다 만능 카드를 만들지만 3성에서는 비용이 1인 만능 카드로 생성됩니다. 마나 부담이 크게 줄어 라운드마다 세 번 사용 조건과 뽑기 연계를 수월하게 굴릴 수 있습니다.",
      ],
    ],
    builds: [
      {
        adventures: ["zoe"],
        zoeEvidence: "guides",
        zoeTip: "비용이 줄어든 뽑기 주문을 먼저 돌려 패를 순환시키고 1비용 만능 카드를 계속 찾으세요. 레드 카드로 라운드 종료 전 포로를 쓸고 골드 카드로 남은 챔피언을 묶으면 됩니다.",
        title: "운명의 덱 / 이글거리는 광휘",
        condition: "6성 추천 / 유물 슬롯 3개",
        stage: { star: 6, reason: "운명 카드가 강화되므로 운명의 덱으로 만능 카드를 더 자주 쓰는 편이 좋습니다." },
        priority: "consensus",
        additionalSources: [zoeSource(2, 6, 783), zoePost(682887), zoePost(677810), regional],
        slots: ["R0134", "R0123", "R0061"],
        tip: "이글거리는 광휘와 메아리치는 영혼으로 비용이 낮은 주문을 계속 돌리세요. 운명의 덱으로 얻은 만능 카드와 3성 능력까지 겹치면 전장을 지키면서 뽑기 횟수를 빠르게 채울 수 있습니다.",
      },
      {
        title: "스웨인의 까마귀 군대 / 장전된 화약",
        condition: "5성 이전 / 유물 슬롯 3개",
        stage: { star: 5, before: true, reason: "시작 마나가 2일 때 스웨인의 까마귀 군대와 장전된 화약을 함께 쓰면 첫 라운드에 트위스티드 페이트를 낼 수 있습니다." },
        priority: "general",
        slots: ["R0104", "R0065", "R0061"],
        tip: "스웨인의 까마귀 군대로 게임 시작부터 적 넥서스에 피해를 입혀 장전된 화약의 약탈로 비용을 바로 줄이세요. 일찍 소환한 트위스티드 페이트의 푸른 카드로 마나를 돌려받으면 카드 연계를 길게 이어 갈 수 있습니다.",
      },
    ],
    powers: [
      pickPower(
        "P0087",
        "카드를 뽑을 때마다 모든 아군 공격력이 올라 뽑기를 반복하는 트위스티드 페이트와 그대로 맞물립니다.",
        true,
      ),
      pickPower(
        "P0084",
        "만능 카드와 생성 주문의 비용이 줄어 라운드마다 세 장 이상 몰아 쓰기가 훨씬 쉬워집니다.",
        true,
      ),
      pickPower(
        "P0074",
        "매 라운드 첫 카드를 복사해 초반 템포를 살리면서 뽑기 수단도 함께 늘려 줍니다.",
      ),
      pickPower(
        "P0105",
        "라운드 시작에 일회용 카드를 한 장 더 뽑아 레벨 업과 뽑기 운 연계를 앞당깁니다.",
      ),
      pickPower(
        "P0104",
        "라운드 시작마다 일회용 단검을 만들어 약탈 조건과 세 번째 카드 조건을 편하게 채웁니다.",
      ),
      pickPower(
        "P0106",
        "비용 0 일회용 모조품으로 손패 순환과 세 번째 카드 조건을 부담 없이 맞출 수 있습니다.",
      ),
    ],
    powersNote:
      "손패가 가득 차면 새로 생성되는 만능 카드와 추가 뽑기가 사라지므로, 신속 거래·모조품 제작·단검 투척처럼 매 라운드 카드를 늘리는 능력은 손패 칸수를 먼저 확인하고 쓰세요.",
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
