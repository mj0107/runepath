import { zoePost, zoeSource } from "@/content/adventures/zoe-source";
import { edition } from "../edition";
import powerGlossary from "@/content/glossary/powers.generated.json";
import type { PowerPick } from "../types";
import { sources } from "@/content/sources";
import wiki from "@/content/sources/wiki/spirit-blossom-teemo.json";
import relicGuide from "@/content/sources/runeterra-relics/spirit-blossom-teemo.json";
import regional from "@/content/sources/dcinside/680516.json";

const glossary = powerGlossary as Record<string, { name: string; effect: string; rarity: string }>;
const pickPower = (id: string, note: string, core = false): PowerPick => {
  const entry = glossary[id];
  return { id, name: entry?.name ?? id, effect: entry?.effect ?? "", rarity: entry?.rarity as PowerPick["rarity"], note, ...(core ? { core: true } : {}) };
};

export default edition(
  {
    revision: { version: "1.1.7", patch: "7.12", reviewedAt: "2026-12-28" },
    overview: {
      headline: "상대가 뽑기 전에 손을 비우세요",
      intro:
        "함정이 발동할 때마다 비용이 줄어든 상대 카드의 복사본을 얻습니다. 손패가 넘치지 않게 쓸 수 있는 일회용 카드부터 처리하세요.",
      win: "상대가 함정에 걸린 카드를 5장 뽑으면 장난꾸러기 왕으로 레벨 업합니다. 이후에는 넥서스 타격으로도 독버섯을 심고 상대가 함정 카드를 뽑을 때마다 모든 적에게 피해를 3 입혀 전장까지 정리합니다.",
    },
    tactics: [
      [
        "첫 손패",
        "버섯 강아지로 초반부터 적 덱에 독버섯을 심고 그림자 사기꾼으로 빼앗은 아군의 능력치를 보태세요. 낚아채기!는 함정을 미리 심어 둔 뒤 쓰면 상대가 강제로 카드를 뽑게 해 함정을 터뜨리기 좋습니다.",
      ],
      [
        "모험 중 선택",
        "함정을 심는 효과와 함께 상대가 카드를 뽑게 만드는 능력이나 카드를 우선 고르세요.",
      ],
    ],
    growth: [
      [
        "2성 헤헤헤",
        "시작 마나가 1 늘어나고 빼앗은 카드를 쓰거나 빼앗은 아군이 적 넥서스를 타격할 때마다 적 덱에 독버섯 3장을 설치합니다. 훔쳐 온 카드를 활용하는 것만으로 함정이 계속 불어납니다.",
      ],
      [
        "3성 그것도 내가 가져가지",
        "함정으로 얻는 일회용 복사본의 비용 감소량이 1성의 2 고정에서 해당 카드에 걸린 함정 수의 2배로 늘어납니다. 함정이 여러 개 겹친 카드는 사실상 무료로 쓸 수 있어 전개 속도가 크게 빨라집니다.",
      ],
    ],
    builds: [
      {
        adventures: ["zoe"],
        zoeEvidence: "guides",
        zoeTip: "적 덱 상단에 독버섯과 섬광탄을 겹쳐 쌓은 뒤 공포 선사와 훔친 카드로 손패와 필드를 굴리세요. 함정 피해가 들어갈 때 남은 포로부터 먼저 정리하면 후반 압박이 한결 편합니다.",
        title: "말썽꾼의 플룻 / 마법공학 소총",
        condition: "유물 슬롯 3개",
        priority: "consensus",
        additionalSources: [zoeSource(4, 7, 681), zoePost(682887), zoePost(681146), zoePost(677810), { title: "YouTube", url: "https://www.youtube.com/watch?v=BeEGApQnAoM" }, regional],
        slots: ["R0136", "R0107", "R0121"],
        rune: { id: "P0860", required: true },
        tip: "말썽꾼의 플룻과 마법공학 소총으로 적 덱 위쪽에 독버섯과 섬광탄 함정을 겹쳐 쌓으세요. 상대가 함정 카드를 뽑을 때 3성 효과로 일회용 복사본을 아주 싸게 확보하고 무해한 허수아비의 공포 선사로 압박을 이어 가기 좋습니다.",
      },
      {
        title: "말썽꾼의 플룻 / 무해한 허수아비",
        adventures: ["zoe"],
        zoeEvidence: "guide",
        condition: "10성 조이 모험",
        priority: "adventure",
        slots: ["R0136", "R0121", "R0123"],
        rune: { id: "P0860", required: true },
        tip: "말썽꾼의 플룻으로 독버섯을 심고 무해한 허수아비로 상대 덱을 빠르게 깎으세요. 이글거리는 광휘가 강화한 저비용 주문과 상대에게서 훔쳐 온 복사본 유닛을 전장에 더해 공세를 이어 가면 됩니다.",
      },
    ],
    powers: [
      pickPower(
        "P0074",
        "매 턴 처음 쓰는 카드를 복사해 함정 설치 주문이나 빼앗은 고효율 카드를 두 번 활용할 수 있습니다.",
        true,
      ),
      pickPower(
        "P0113",
        "모든 주문의 비용이 줄어들어 함정 주문과 일회용 복사본 주문을 손패가 넘치기 전에 처리하기 좋습니다.",
        true,
      ),
      pickPower(
        "P0842",
        "아군이 소환되거나 공격할 때마다 적 덱 위쪽 8장에 섬광탄 함정을 설치해 함정 발동 빈도를 꾸준히 높입니다.",
      ),
      pickPower(
        "P0059",
        "주문을 쓸 때마다 적 넥서스에 피해를 입혀 버섯 확산 룬과 맞물려 독버섯을 빠르게 불립니다.",
      ),
      pickPower(
        "P0325",
        "라운드 시작마다 손에 든 주문의 비용을 줄여 빼앗은 카드와 함정 주문을 막힘없이 전개합니다.",
      ),
      pickPower(
        "P0114",
        "집중 주문을 한 번 더 사용해 함정 설치와 전개 효율을 크게 끌어올립니다.",
      ),
    ],
    tooltipPowers: [
      { id: "P0485", ...powerGlossary.P0485 },
    ],
    powersNote:
      "함정으로 얻는 일회용 복사본이 손패를 빠르게 채우므로, 생성 카드의 비용이 늘어나게 만드는 효과(뜻밖의 탄생 등)나 불필요하게 손패를 막는 능력은 피하세요.",
    powerRefs: [sources.riotPowers],
  },
  {
    wiki,
    relicGuide,
    regional,
    cardSet: {
      title: "Data Dragon 카드",
      url: "https://dd.b.pvp.net/7_12_0/tpoc/ko_kr/data/tpoc-ko_kr.json",
    },
  },
);
