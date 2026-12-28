import { zoeCarapacePatch, zoePost, zoeSource } from "@/content/adventures/zoe-source";
import { edition } from "../edition";
import type { PowerPick } from "../types";
import { sources } from "@/content/sources";
import powerGlossary from "@/content/glossary/powers.generated.json";
import wiki from "@/content/sources/wiki/anivia.json";
import relicGuide from "@/content/sources/runeterra-relics/anivia.json";
import regional from "@/content/sources/dcinside/652161.json";

const pickPower = (
  id: keyof typeof powerGlossary,
  note: string,
  core = false,
): PowerPick => {
  const { name, effect, rarity } = powerGlossary[id];
  return {
    id,
    name,
    effect,
    rarity: rarity as PowerPick["rarity"],
    note,
    ...(core && { core }),
  };
};

export const powers: readonly PowerPick[] = [
  pickPower("P0444", "애니비아가 공격할 때 적 전체가 받는 스킬 피해가 두 배로 늘어납니다."),
  pickPower(
    "P0111",
    "매 라운드 주문 마나를 채워 주므로 원소 주문을 꾸준히 사용해 각성을 앞당기고 초반 전장을 버티기 좋습니다.",
    true,
  ),
  pickPower(
    "P0113",
    "원소 주문과 제거 주문의 비용이 줄어들어 한 라운드에 여러 장을 연달아 쓸 수 있습니다. 3성에서는 빈 마나 보석 확보 속도도 크게 빨라집니다.",
    true,
  ),
  pickPower(
    "P0326",
    "애니비아의 공격 스킬과 원소 주문의 피해가 모두 2 늘어납니다. 6성 결정화로 공격력이 0이 된 적을 상대할 때는 늘어난 피해까지 두 배로 들어갑니다.",
    true,
  ),
  pickPower(
    "P0067",
    "게임 시작부터 마나 보석이 하나 늘어나 애니비아 소환과 각성 시점을 한 라운드 앞당길 수 있습니다.",
  ),
  pickPower(
    "P0137",
    "매 라운드 최강인 적을 동상에 걸리게 해 얼음불사조 알이 깨어날 시간을 벌어 줍니다. 6성의 두 배 피해 조건도 안정적으로 채웁니다.",
  ),
  pickPower(
    "P0223",
    "직전에 쓴 핵심 원소 주문을 다음 라운드에 한 번 더 사용해 추가 드로우 없이도 마나 보석 확보와 필드 정리를 이어 갈 수 있습니다.",
  ),
];

export const powersNote =
  "애니비아와 원소 주문의 비용이 무거운 편이라 초반에 손패가 말리기 쉽습니다. 공격력 버프 위주 능력보다는 마나 보석, 주문 마나 회복, 주문 비용 감소, 동상 능력을 우선 고르세요.";

const base = edition(
  {
    revision: { version: "1.1.7", patch: "7.12", reviewedAt: "2026-12-28" },
    overview: {
      headline: "원소 주문으로 각성을 앞당기세요",
      intro:
        "원소 주문과 스킬로 마나 보석을 빠르게 늘린 뒤 애니비아의 공격 스킬로 적 전체에 피해를 줍니다.",
      win: "각성 조건을 채우면 애니비아가 레벨 업합니다. 레벨 업하면 공격 시 모든 적 유닛과 적 넥서스에 입히는 피해가 1에서 2로 늘어납니다.",
    },
    tactics: [
      [
        "첫 손패",
        "초반 방어에 강한 2비용 뼈 점술가와 각성 뒤 6/6 압도 유닛이 되는 떠돌이 주술사를 우선 남기세요. 매서운 바람은 비용이 5로 무거우니 당장 방어가 급한 상대가 아니라면 돌려보내는 편이 낫습니다.",
      ],
      [
        "운영 주의점",
        "애니비아가 쓰러지면 얼음불사조 알로 변해 다음 라운드까지 버텨야 합니다. 알이 깨어나기 전에 전장이 밀리지 않도록 방어 유닛을 남겨 두세요.",
      ],
    ],
    growth: [
      [
        "2성 빙하 범람",
        "시작 마나가 1 늘어나 초반 2비용 유닛 전개와 주문 사용이 한결 수월해집니다. 각성한 뒤에는 마나 보석을 추가로 얻는 대신 아군 모두에게 +1|+1을 부여해 후반 전장도 강해집니다.",
      ],
      [
        "3성 겨울의 은혜 II",
        "1성에서는 원소 주문이나 스킬을 써도 다음 라운드 임시 마나 보석 하나만 얻지만 3성에서는 영구적인 빈 마나 보석을 얻습니다. 각성 시점이 크게 앞당겨집니다.",
      ],
    ],
    builds: [
      {
        title: "화학공학 복제기 / 수호 천사",
        condition: "유물 슬롯 3개",
        priority: "general",
        slots: ["R0048", "R0007", "R0089"],
        tip: "마나 보석이 6개 이상 모이면 화학공학 복제기로 주문을 두 번 써서 적 유닛을 정리하세요. 애니비아가 수호 천사로 부활할 수 있도록 전장 한 칸은 비워 두세요.",
      },
      {
        title: "공허 태생 껍질 / 수호 천사 / 화학공학 복제기",
        adventures: ["zoe"],
        zoeEvidence: "guideVideo",
        condition: "10성 조이 모험",
        priority: "consensus",
        slots: ["R0049", "R0007", "R0048"],
        communitySources: [zoeCarapacePatch, zoeSource(3, 6, 67), zoePost(682887), { title: "YouTube", url: "https://www.youtube.com/watch?v=LVg8sIycbjY" }],
        tip: "애니비아의 공격 스킬로 포로를 처치해 키워드를 얻으세요. 수호 천사의 불사는 한 번만 발동하니 애니비아가 쓰러질 때 알이 들어갈 자리를 남겨 두세요.",
      },
    ],
  },
  {
    wiki,
    relicGuide,
    regional,
    cardSet: {
      title: "Data Dragon 카드",
      url: "https://dd.b.pvp.net/7_12_0/set1/ko_kr/data/set1-ko_kr.json",
    },
  },
);

const guide = {
  ...base,
  references: {
    ...base.references,
    powers: [sources.riotPowers, wiki, relicGuide, regional],
  },
  powers,
  powersNote,
};

export default guide;
