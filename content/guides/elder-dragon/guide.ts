import { zoePost, zoeSource } from "@/content/adventures/zoe-source";
import { edition } from "../edition";
import powerGlossary from "@/content/glossary/powers.generated.json";
import type { PowerPick } from "../types";
import { sources } from "@/content/sources";
import wiki from "@/content/sources/wiki/elder-dragon.json";
import relicGuide from "@/content/sources/runeterra-relics/elder-dragon.json";
import regional from "@/content/sources/dcinside/680514.json";

const glossary = powerGlossary as Record<
  string,
  { name: string; effect: string; rarity: string }
>;

const pickPower = (id: string, note: string, core = false): PowerPick => {
  const { name, effect, rarity } = glossary[id];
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
      headline: "기본 비용이 6 이상인 유닛을 먼저 찾으세요",
      intro:
        "비용이 줄어든 대형 유닛을 전개하고 용의 은혜로 능력치와 키워드를 보태 공격력 합계를 높입니다.",
      win: "공격한 아군 공격력의 합이 75 이상에 도달하면 장로 드래곤이 레벨 업합니다. 레벨 업하면 능력치가 30/30이 되고 상대가 막을 수 없어 그대로 경기를 끝냅니다.",
    },
    tactics: [
      [
        "첫 손패",
        "쓰러지면서 통찰력의 문장으로 마나를 늘려 주는 푸른 파수꾼과 손패의 대형 유닛에 주문 방어막이나 압도를 붙여 주는 홍옥안의 요술사를 우선 남기세요. 날카로운 시야는 초반 교전을 버티거나 포착 불가 적을 막아야 할 때 유용합니다.",
      ],
      [
        "모험 중 선택",
        "비용이 6 이상인 대형 유닛을 고르더라도 초반을 버틸 저비용 방어 유닛과 마나 보충 수단까지 전부 빼지는 마세요. 대형 유닛이 나오기 전에 넥서스 체력이 크게 깎이지 않게 균형을 맞추는 편이 안전합니다.",
      ],
    ],
    growth: [
      [
        "2성 드래곤의 성위",
        "시작 마나가 1 늘고 기본 비용이 6 이상인 아군을 낼 때마다 무작위 용의 은혜 하나가 추가로 붙습니다. 대형 유닛 하나가 용의 은혜를 두 개씩 받으며 나와 장로 드래곤의 비용 감소도 훨씬 빨라집니다.",
      ],
      [
        "3성 고룡 II",
        "기본 비용이 6 이상인 아군의 비용이 1 대신 2씩 줄어듭니다. 6비용 유닛을 4마나로 낼 수 있어 중반부터 매 라운드 대형 유닛을 몰아치기 쉬워집니다.",
      ],
    ],
    builds: [
      {
        adventures: ["zoe"],
        zoeEvidence: "guide",
        zoeTip: "장로 드래곤의 공격력이 10 이상일 때 손에서 내면 정지 명령으로 최강인 적에게 도전합니다. 차원문 친구들로 얻은 유닛을 더 낼 수 있게 전장 두 칸을 비워 두세요.",
        title: "별벼림 건틀릿 / 정지 명령",
        condition: "유물 슬롯 3개",
        priority: "consensus",
        additionalSources: [zoePost(682887), zoePost(681154), zoePost(677810)],
        slots: ["R0082", "R0108", "R0066"],
        tip: "별벼림 건틀릿의 시작 마나로 기본 비용이 6 이상인 대형 유닛을 일찍 꺼내세요. 장로 드래곤이 나오면 정지 명령으로 최강인 적을 바로 끊고 차원문 친구들이 만드는 0비용 고비용 유닛 둘로 전장을 채울 수 있습니다.",
      },
      {
        title: "사라진 양피지 / 용맹의 찬가",
        condition: "유물 슬롯 3개",
        priority: "accessible",
        slots: ["R0015", "R0037", "R0048"],
        tip: "사라진 양피지로 주문 마나를 회복해 용맹의 찬가가 만든 배가된 용기를 바로 쓰세요. 마나 보석이 6개 이상 모이면 화학공학 복제기로 배가된 용기가 두 번 발동해 공격력이 네 배로 뛰어오릅니다.",
      },
      {
        title: "별벼림 건틀릿 / 정지 명령 / 내면의 야수",
        adventures: ["zoe"],
        condition: "10성 조이 모험",
        priority: "adventure",
        slots: ["R0082", "R0108", "R0080"],
        communitySources: [zoeSource(3, 6, 175)],
        tip: "시작 마나로 비용 6 이상 유닛을 일찍 펼쳐 압도로 포로를 뚫고, 공격력 10 이상 장로 드래곤의 자유 공격으로 적 챔피언을 자르세요.",
      },
    ],
    powers: [
      pickPower(
        "P0069",
        "기본 비용이 6 이상인 아군은 대부분 공격력이 5 이상으로 나와 소환 즉시 최약인 적을 정리합니다. 초반부터 전장 주도권을 잡는 데 가장 안정적입니다.",
        true,
      ),
      pickPower(
        "P0067",
        "시작 마나가 1 늘어나 고룡으로 비용이 줄어든 대형 유닛을 한 라운드 먼저 전개할 수 있습니다. 별벼림 건틀릿까지 있으면 초반 전개 속도가 크게 빨라집니다.",
        true,
      ),
      pickPower(
        "P0075",
        "매 라운드 마나 보석이 늘어나 고비용 유닛을 연달아 내고 장로 드래곤의 레벨 업 조건을 훨씬 빠르게 채웁니다.",
        true,
      ),
      pickPower(
        "P0074",
        "매 턴 처음 내는 대형 유닛을 복사해 용의 은혜와 공격력 합계를 한 번에 두 배로 늘립니다.",
      ),
      pickPower(
        "P0601",
        "공격력이 5 이상인 아군을 사용할 때마다 모든 적에게 피해를 3 입힙니다. 대형 유닛이 많은 덱이라 전장 전체를 정리하기 좋습니다.",
      ),
      pickPower(
        "P1057",
        "공격력이 5 이상인 아군을 사용할 때 최강인 적을 바로 타격합니다. 장로 드래곤이 나오면 그 적을 침묵시켜 까다로운 키워드까지 함께 끊습니다.",
      ),
      pickPower(
        "P0064",
        "매 라운드 최강인 적을 기절시켜 대형 유닛이 나오기 전 초반 넥서스 체력을 지키기 수월합니다.",
      ),
      pickPower(
        "P0107",
        "매 라운드 최강인 적을 동상에 걸리게 해 초반 방어 부담을 덜어 줍니다.",
      ),
    ],
    powersNote:
      "기본 비용이 6 이상인 유닛이 주력이라 저비용 주문·생성 카드 중심 능력은 효율이 떨어집니다. 초반에 손패가 말리지 않도록 마나 보충과 즉시 타격 능력을 우선 챙기면 안전합니다.",
    powerRefs: [sources.riotPowers],
  },
  {
    wiki,
    relicGuide,
    regional,
    cardSet: {
      title: "Data Dragon 카드",
      url: "https://dd.b.pvp.net/7_12_0/set8/ko_kr/data/set8-ko_kr.json",
    },
  },
);
