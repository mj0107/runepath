import { zoePost, zoeSource } from "@/content/adventures/zoe-source";
import { edition } from "../edition";
import powerGlossary from "@/content/glossary/powers.generated.json";
import type { PowerPick } from "../types";
import { sources } from "@/content/sources";
import wiki from "@/content/sources/wiki/neeko.json";
import relicGuide from "@/content/sources/runeterra-relics/neeko.json";
import regional from "@/content/sources/dcinside/680514.json";

const glossary = powerGlossary as Record<string, { name: string; effect: string; rarity: string }>;
const pickPower = (id: string, note: string, core = false): PowerPick => {
  const entry = glossary[id];
  return { id, name: entry?.name ?? id, effect: entry?.effect ?? "", rarity: entry?.rarity as PowerPick["rarity"], note, ...(core ? { core: true } : {}) };
};

export default edition(
  {
    revision: { version: "1.1.5", patch: "7.12", reviewedAt: "2026-12-28" },
    overview: {
      headline: "서로 다른 종족을 모으세요",
      intro:
        "다양한 종족을 전개해 비용을 아끼면서 공격에 참여한 종족 수를 빠르게 채우는 챔피언입니다.",
      win: "서로 다른 종족 6종 이상으로 공격하면 니코가 레벨 업하고 포착 불가를 얻습니다. 레벨 업할 때와 이후 공격할 때마다 종족에 속한 모든 아군이 어디에 있든 +1|+1을 받습니다.",
    },
    tactics: [
      [
        "첫 손패",
        "초반 전개를 맡을 2비용 유닛인 새끼 서리털가죽과 다발그물 직조거미를 우선 남기세요. 3비용 신속 주문 형상 분리는 적 주문에 처치될 핵심 아군을 살리거나 공격 시 종족 수를 보탤 때 챙겨 두면 유용합니다.",
      ],
      [
        "운영 주의점",
        "매 라운드 첫 비용 감소를 받으려면 전장에 아직 없는 종족부터 먼저 내세요. 이미 전장에 있는 중복 종족 유닛은 공격보다 초반 방어에 먼저 소모하는 편이 좋습니다.",
      ],
    ],
    growth: [
      [
        "2성 나 니코 아니다",
        "시작 마나가 1 늘어 1라운드부터 니코나 2비용 종족 유닛을 1성 비용 감소와 함께 여러 장 펼칠 수 있습니다. 종족이 있는 아군은 모두 여파를 얻고 종족이 없는 아군도 형상변환자가 되어 레벨 업과 넥서스 압박이 함께 쉬워집니다.",
      ],
      [
        "3성 야생의 조화 II",
        "라운드마다 처음 내는 새 종족 아군의 비용이 1 대신 2 줄어듭니다. 2비용 추종자를 무료로 깔고 비싼 유닛까지 두 라운드 일찍 꺼내며 전장을 빠르게 채울 수 있습니다.",
      ],
    ],
    builds: [
      {
        title: "메아리치는 영혼 / 이글거리는 광휘",
        adventures: ["zoe"],
        zoeEvidence: "guides",
        condition: "10성 조이 모험",
        priority: "consensus",
        additionalSources: [zoeSource(3, 6, 523), zoePost(682887), zoePost(681154)],
        slots: ["R0061", "R0123", "R0052"],
        tip: "뽑기 주문과 저렴한 형상 분리로 니코를 반복 소환해 서사급 아이템을 쌓은 뒤, 아이템 붙은 아군으로 변신 챔피언과 포로를 먼저 끊으세요.",
      },
      {
        title: "메아리치는 영혼 / 공포분쇄 도끼",
        condition: "유물 슬롯 3개",
        priority: "general",
        slots: ["R0061", "R0097", "R0080"],
        tip: "공격 전에 서로 다른 종족 아군을 최대한 펼쳐 두세요. 2성 여파와 내면의 야수의 압도 및 종족 강화에 공포분쇄 도끼의 가속까지 겹쳐 전장 화력이 크게 올라갑니다.",
      },
    ],
    powers: [
      pickPower(
        "P0074",
        "매 턴 처음 사용하는 니코나 종족 유닛, 형상 분리를 복사해 전장을 채우고 서사급 아이템을 빠르게 불립니다.",
        true,
      ),
      pickPower(
        "P0109",
        "매 라운드 공짜 포로 종족을 소환해 서로 다른 종족 조건을 손쉽게 채웁니다.",
        true,
      ),
      pickPower(
        "P0101",
        "게임 시작 시 덱의 2비용 종족 유닛을 바로 소환해 초반 레벨 업 속도를 앞당깁니다.",
        true,
      ),
      pickPower(
        "P0112",
        "매 라운드 결집해 레벨 업한 니코의 공격 시 종족 전체 강화를 쉴 틈 없이 발동합니다.",
      ),
      pickPower(
        "P0090",
        "2성 효과의 여파를 비롯해 여러 키워드를 가진 종족 아군의 능력치를 크게 끌어올립니다.",
      ),
      pickPower(
        "P0115",
        "아군이 보유한 키워드를 전장 전체에 퍼뜨려 압도나 포착 불가 등을 손쉽게 공유합니다.",
      ),
      pickPower(
        "P0075",
        "추가 마나로 여러 종족 유닛을 한 라운드에 몰아 내어 초반 전장을 빠르게 장악합니다.",
      ),
      pickPower(
        "P0071",
        "여파와 종족 강화로 커진 아군의 화력을 적 넥서스까지 그대로 꽂아 넣습니다.",
      ),
    ],
    powersNote:
      "서로 다른 종족 아군을 빠르게 전개하고 공격 횟수를 늘리는 능력이 잘 맞습니다. 전장 칸을 차지하는 고정 토큰 소환 능력은 종족 6종 배치에 방해될 수 있으니 주의하세요.",
    powerRefs: [sources.riotPowers],
  },
  {
    wiki,
    relicGuide,
    regional,
    cardSet: {
      title: "Data Dragon 카드",
      url: "https://dd.b.pvp.net/7_12_0/set7b/ko_kr/data/set7b-ko_kr.json",
    },
  },
);
