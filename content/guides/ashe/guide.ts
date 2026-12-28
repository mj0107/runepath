import { zoePost, zoeSource } from "@/content/adventures/zoe-source";
import { edition } from "../edition";
import { sources } from "@/content/sources";
import powerGlossary from "@/content/glossary/powers.generated.json";
import type { PowerPick } from "../types";
import wiki from "@/content/sources/wiki/ashe.json";
import relicGuide from "@/content/sources/runeterra-relics/ashe.json";
import regional from "@/content/sources/dcinside/652161.json";

const powersById = powerGlossary as Record<
  string,
  { name: string; effect: string; rarity: string }
>;

const pickPower = (id: string, note: string, core = false): PowerPick => {
  const { name, effect, rarity } = powersById[id] ?? {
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
    revision: { version: "1.1.5", patch: "7.12", reviewedAt: "2026-12-28" },
    overview: {
      headline: "공격력이 0인 적은 잡지 말고 남겨 두세요",
      intro:
        "애쉬가 레벨 업하면 공격력이 0인 적은 방어할 수 없습니다. 공격 직전에 남은 방어 유닛을 동상에 걸리게 하세요.",
      win: "적 다섯 이상의 공격력을 0으로 낮추면 애쉬가 레벨 업하고 덱 맨 위에 수정 화살 1장을 생성합니다. 이후 공격력이 0인 적은 아군 공격을 막지 못합니다.",
    },
    tactics: [
      [
        "첫 손패",
        "덱 위 아군 둘을 강화하는 1비용 전조의 매와 방어 후 카드를 보충하는 아바로사 보초를 우선 남기세요. 전리품 공유는 약탈 조건을 채워야 카드를 뽑을 수 있으므로 초반 공격이 가능한 손패일 때 함께 들고 가기 좋습니다.",
      ],
      [
        "운영 주의점",
        "이미 공격력이 0인 적에게 동상을 중복으로 쓰면 애쉬의 레벨 업 횟수가 오르지 않습니다. 공격력이 남아 있는 다른 적을 노려 동상을 분배하세요.",
      ],
    ],
    growth: [
      [
        "2성 아바로사 영혼",
        "시작 마나가 1 늘고 아군이 공격력이 0인 적을 처치할 때마다 +1|+1을 얻습니다. 1성의 약점 노출로 동상에 걸린 적을 안전하게 끊으면서 아군을 키우기 좋습니다.",
      ],
      [
        "3성 서리 화살 II",
        "1성에서는 공격 토큰이 있는 라운드에만 최강인 적을 얼리지만 3성에서는 수비 라운드에도 발동합니다. 공격력이 가장 높은 상대 유닛을 매 라운드 묶고 애쉬의 레벨 업도 훨씬 빨리 채웁니다.",
      ],
    ],
    builds: [
      {
        adventures: ["zoe"],
        zoeEvidence: "guides",
        zoeTip: "동상으로 애쉬의 공격력을 키우며 교전으로 적 챔피언을 먼저 정리한 뒤, 넥서스 피해가 들어갈 때 애쉬를 내서 끝내세요.",
        title: "관리자의 관문 부수기 / 관리자의 관문 부수기",
        condition: "6성 추천 / 유물 슬롯 3개",
        stage: { star: 6, reason: "동상으로 깎은 공격력을 손에 든 아군에게 나눠 줍니다. 애쉬의 공격력이 오를수록 관리자의 관문 부수기 세 개로 주는 피해도 커집니다." },
        priority: "consensus",
        additionalSources: [zoeSource(3, 6, 84), zoePost(682887), zoePost(681174), zoePost(677810), regional],
        slots: ["R0038", "R0038", "R0038"],
        tip: "6성 아바로사의 선물로 손에 든 애쉬의 공격력을 충분히 키운 뒤 손에서 사용하세요. 그러면 관리자의 관문 부수기 세 개가 연달아 발동해 적 넥서스를 세 번 타격합니다.",
      },
      {
        title: "메아리치는 영혼 / 대장군의 대책",
        condition: "4성 추천 / 유물 슬롯 3개",
        stage: { star: 4, reason: "매 라운드 처음 소환된 적은 자동으로 동상에 걸립니다. 대장군의 대책으로 받은 주문은 두 번째 적에게 쓰세요." },
        priority: "general",
        slots: ["R0061", "R0020", "R0109"],
        tip: "얼음 무덤으로 애쉬를 안전하게 불러낸 뒤 대장군의 대책과 메아리치는 영혼으로 챔피언 주문을 꾸준히 확보하세요. 상대가 첫 유닛을 내기 전에 서둘러 주문을 쓰지 않아도 됩니다.",
      },
    ],
    powers: [
      pickPower(
        "P0075",
        "매 라운드 마나 보석이 늘어 애쉬와 동상 주문을 빠르게 이어 갈 수 있습니다.",
      ),
      pickPower(
        "P0074",
        "첫 카드를 복사해 애쉬 소환이나 동상 주문을 한 번 더 활용할 수 있습니다.",
      ),
      pickPower(
        "P0107",
        "매 라운드 최강인 적을 동상에 걸리게 해 애쉬의 레벨 업과 아바로사 영혼을 꾸준히 채웁니다.",
        true,
      ),
      pickPower(
        "P0111",
        "매 라운드 주문 마나를 회복해 얼음 무덤이나 챔피언 주문을 부담 없이 사용할 수 있습니다.",
        true,
      ),
      pickPower(
        "P0036",
        "매 라운드 최강인 적을 기절시켜 공격로를 열고 3성 서리 화살 II와 겹치지 않게 다른 적을 묶기 좋습니다.",
      ),
    ],
    powersNote:
      "동상은 이미 공격력이 0인 적에게 중복으로 걸려도 애쉬의 레벨 업 횟수가 오르지 않습니다. 공격력이 남아 있는 다른 적에게 분배할 수 있는 능력을 우선 고르세요.",
    powerRefs: [sources.riotPowers],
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
