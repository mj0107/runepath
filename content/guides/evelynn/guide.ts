import { zoePost, zoeSource } from "@/content/adventures/zoe-source";
import { edition } from "../edition";
import { sources } from "@/content/sources";
import powerGlossary from "@/content/glossary/powers.generated.json";
import type { PowerPick } from "../types";
import wiki from "@/content/sources/wiki/evelynn.json";
import relicGuide from "@/content/sources/runeterra-relics/evelynn.json";
import regional from "@/content/sources/dcinside/680514.json";

const glossary = powerGlossary as Record<
  string,
  { name: string; effect: string; rarity: string }
>;

const pickPower = (id: string, note: string, core = false): PowerPick => {
  const { name, effect, rarity } = glossary[id] ?? {
    name: id,
    effect: "",
    rarity: "일반급",
  };
  return {
    id,
    name,
    effect,
    rarity: rarity as PowerPick["rarity"],
    note,
    ...(core && { core }),
  };
};

export default edition(
  {
    revision: { version: "1.1.4", patch: "7.12", reviewedAt: "2026-12-28" },
    overview: {
      headline: "껍데기를 한 번에 하나씩 쓰세요",
      intro:
        "이블린이 여러 번 레벨 업하며 아군 전체를 키우도록 초반 아군 사망 횟수를 아껴야 합니다.",
      win: "이블린이 전장에 있을 때 아군 껍데기를 처치하면 그 껍데기의 이로운 키워드를 그 라운드에 얻으며 레벨 업합니다. 아군 사망 횟수가 6명 미만이면 라운드 종료 시 1레벨로 돌아가 다음 라운드에 다시 레벨 업합니다.",
    },
    tactics: [
      [
        "첫 손패",
        "초반에 바로 내기 좋은 간수의 사냥감과 멈추지 않는 보초는 이블린이 나오기 전 사망 횟수를 쓰지 않게 조심해 운영하세요. 증오의 가시는 껍데기를 만들면서 적 주력 유닛을 끊어 주므로 이블린 소환 전후로 쓰기 좋게 챙겨 두세요.",
      ],
      [
        "운영 주의점",
        "아군이 6명 이상 사망하면 이블린이 1레벨로 돌아가지 않아 레벨 업 강화를 더는 반복할 수 없습니다. 이블린이 전장에 나오기 전까지는 불필요한 교전으로 아군이 죽지 않게 아끼세요.",
      ],
    ],
    growth: [
      [
        "2성 영원한 사랑",
        "시작 마나가 1 늘고 매 라운드 플레이어가 처음으로 아군 추종자를 처치할 때 손에 일회용 복사본이 생깁니다. 증오의 가시나 껍데기 흡수로 사라진 추종자를 다시 쓰게 돼 손패가 마르지 않습니다.",
      ],
      [
        "3성 황홀의 절정 II",
        "아군 챔피언이 레벨 업할 때마다 어디에 있든 모든 아군이 받는 강화가 +1|+1에서 +2|+2로 두 배가 됩니다. 이블린이 레벨 업을 두세 번만 반복해도 전장과 덱의 모든 아군이 튼튼한 능력치를 얻습니다.",
      ],
    ],
    builds: [
      {
        title: "세이렌의 부름 / 폭풍의 검",
        condition: "유물 슬롯 3개",
        priority: "general",
        adventures: ["zoe"],
        zoeEvidence: "guide",
        zoeTip: "세이렌의 부름으로 받은 이블린을 낼 때까지 아군을 살려 두세요. 공격한 뒤 껍데기를 흡수해 레벨 업하면 포로가 모두 기절하고 한 번 더 공격할 수 있습니다.",
        additionalSources: [zoePost(682887)],
        slots: ["R0117", "R0031", "R0001"],
        tip: "세이렌의 부름으로 첫 손패에 이블린을 확정으로 챙기고 레벨 업 직전에 먼저 공격하세요. 이후 껍데기를 흡수해 레벨 업하면 폭풍의 검으로 적 전체가 기절하고 크라운가드 유산으로 결집해 수비 없는 넥서스를 한 번 더 칩니다.",
      },
      {
        title: "스웨인의 까마귀 군대 / 장전된 화약",
        condition: "유물 슬롯 3개",
        priority: "general",
        slots: ["R0104", "R0065", "R0031"],
        tip: "스웨인의 까마귀 군대가 게임 시작 시 적 넥서스에 피해를 줘 장전된 화약의 약탈 비용 감소로 이블린을 일찍 꺼냅니다. 상대가 공격을 준비할 때 레벨 업을 맞춰 폭풍의 검으로 적 전체를 기절시키세요.",
      },
      {
        title: "그림자의 사도 / 크라운가드 유산 / 폭풍의 검",
        adventures: ["zoe"],
        condition: "10성 조이 모험",
        priority: "adventure",
        slots: ["R0060", "R0001", "R0031"],
        communitySources: [zoeSource(3, 5, 208)],
        tip: "껍데기를 소환한 뒤 이블린을 내세요. 레벨 업으로 적이 모두 기절해도 포로는 라운드가 끝나면 변신하니 결집한 즉시 공격하세요.",
      },
    ],
    powers: [
      pickPower(
        "P0075",
        "매 라운드 마나 보석을 얻어 이블린과 껍데기 카드를 빠르게 전개하고 여러 번 레벨 업하기 좋습니다.",
        true,
      ),
      pickPower(
        "P0090",
        "껍데기를 흡수하며 이로운 키워드를 쌓는 이블린 덱의 모든 아군이 키워드 수만큼 추가 능력치를 얻습니다.",
        true,
      ),
      pickPower(
        "P0115",
        "키워드를 가진 껍데기나 아군을 소환하면 그 키워드를 전장의 모든 아군과 나눠 폭발적인 시너지를 냅니다.",
        true,
      ),
      pickPower(
        "P0116",
        "소환하는 껍데기와 아군에 무작위 키워드가 붙어 이블린의 키워드 공유와 진화 효율을 크게 높여 줍니다.",
        true,
      ),
      pickPower(
        "P0067",
        "시작 마나가 1 늘어 이블린을 한 라운드 일찍 꺼내고 레벨 업도 더 빨리 반복할 수 있습니다.",
      ),
      pickPower(
        "P0112",
        "매 라운드 결집해 레벨 업으로 강화된 아군과 키워드 시너지를 곧바로 공격에 활용할 수 있습니다.",
      ),
      pickPower(
        "P0064",
        "라운드마다 가장 강한 적을 기절시켜 이블린이 나올 때까지 아군 사망 횟수를 아끼기 좋습니다.",
      ),
    ],
    powersNote:
      "모험 중에는 이블린이 전장에 나오기 전에 아군을 불필요하게 소환하거나 처치하는 능력은 피하세요. 아군이 6명 사망하면 이블린이 라운드 종료 시 1레벨로 돌아가지 않아 레벨 업 강화를 더는 반복할 수 없습니다.",
    powerRefs: [sources.riotPowers],
  },
  {
    wiki,
    relicGuide,
    regional,
    cardSet: {
      title: "Data Dragon 카드",
      url: "https://dd.b.pvp.net/7_12_0/set6/ko_kr/data/set6-ko_kr.json",
    },
  },
);
