import { zoePost, zoeSource } from "@/content/adventures/zoe-source";
import { edition } from "../edition";
import { sources } from "@/content/sources";
import powerGlossary from "@/content/glossary/powers.generated.json";
import type { PowerPick } from "../types";
import wiki from "@/content/sources/wiki/caitlyn.json";
import relicGuide from "@/content/sources/runeterra-relics/caitlyn.json";
import regional from "@/content/sources/dcinside/680510.json";

const powersById: Record<
  string,
  { name: string; effect: string; rarity: string }
> = powerGlossary;

const pickPower = (id: string, note: string, core = false): PowerPick => {
  const { name, effect, rarity } = powersById[id];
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
    revision: { version: "1.2.3", patch: "7.12", reviewedAt: "2026-12-28" },
    overview: {
      headline: "상대가 카드를 뽑기 전에 섬광탄 함정을 심으세요",
      intro:
        "케이틀린의 타격과 아군 전개로 섬광탄 함정을 꾸준히 심고 상대가 카드를 뽑을 때 적 유닛을 정리합니다.",
      win: "함정 다섯 개 이상을 발동시키면 케이틀린이 레벨 업합니다. 레벨 업하면 타격할 때 섬광탄 함정을 네 개 심고 그 라운드에 발동한 함정 수만큼 적 넥서스에 피해를 줍니다.",
    },
    tactics: [
      [
        "첫 손패",
        "주문을 쓸 때마다 함정을 추가하는 섬광탄 장사꾼과 포착 불가로 안전하게 함정을 심는 잠복 집행관을 우선 남기세요. 고급 정보는 함정 둘을 깔면서 카드도 한 장 뽑아 주므로 2라운드부터 손패를 순환하기 좋습니다.",
      ],
      [
        "운영 주의점",
        "적 전장이 비어 있을 때 섬광탄 함정이 터지면 피해가 빗나갑니다. 상대에게 카드를 강제로 뽑게 하는 카드는 적이 유닛을 꺼낸 뒤에 쓰세요.",
      ],
    ],
    growth: [
      [
        "2성 수사 진행",
        "시작 마나가 1 늘고 아군이 소환되거나 공격할 때마다 적 덱 위쪽 8장에 섬광탄 함정 하나가 깔립니다. 첫 라운드부터 2비용 유닛을 내며 함정을 꾸준히 누적할 수 있어 케이틀린의 레벨 업이 한결 수월해집니다.",
      ],
      [
        "3성 함정 발동 II",
        "함정의 피해 배율이 1성의 두 배에서 세 배로 오릅니다. 섬광탄 함정 한 번에 들어가는 피해가 3으로 뛰어 중반 체력이 높은 적 유닛도 쉽게 끊어 낼 수 있습니다.",
      ],
    ],
    builds: [
      {
        adventures: ["zoe"],
        zoeEvidence: "guide",
        zoeTip: "케이틀린을 내기 전에 주문 마나를 쓰세요. 숨겨진 고서로 채운 마나로 비장의 한 발을 써서 적 챔피언을 처치하고 섬광탄 함정으로 포로를 정리하세요.",
        title: "마법공학 소총 / 무해한 허수아비",
        condition: "6성 추천 / 유물 슬롯 3개",
        stage: { star: 6, reason: "비장의 한 발을 쓸 마나를 남기기 어렵다면 숨겨진 고서로 케이틀린을 낼 때 주문 마나를 채우세요." },
        priority: "consensus",
        additionalSources: [regional, zoePost(682887), zoePost(677810), zoeSource(2, 6, 134)],
        slots: ["R0107", "R0121", "R0113"],
        tip: "마법공학 소총으로 게임 시작부터 함정을 깔고 빗나간 함정도 다시 심어 낭비를 줄이세요. 숨겨진 고서로 주문 마나를 확보한 뒤 무해한 허수아비의 공포 선사로 적 덱을 깎아 함정 발동을 앞당기면 좋습니다.",
      },
      {
        title: "메아리치는 영혼 / 찾아낸 행운 / 대장군의 대책",
        condition: "6성 이전",
        priority: "consensus",
        slots: ["R0061", "R0062", "R0020"],
        communitySources: [
          regional,
          { title: relicGuide.title, url: relicGuide.url + "#build-peacemaker-protocol" },
        ],
        tip: "케이틀린을 내면 찾아낸 행운이 카드를 한 장 뽑아 비용을 0으로 줄입니다. 다음 라운드부터 대장군의 대책으로 받는 필트오버 피스메이커로 적을 처치하고 섬광탄 함정을 심으세요. 메아리치는 영혼 덕분에 챔피언 주문 비용도 1 줄어듭니다.",
      },
      {
        title: "대장군의 대책 / 추적자의 검",
        condition: "유물 슬롯 3개",
        priority: "accessible",
        slots: ["R0020", "R0040", "R0007"],
        tip: "추적자의 검의 소환 타격으로 케이틀린을 내자마자 섬광탄 함정을 심으세요. 대장군의 대책이 매 라운드 주는 챔피언 주문과 수호 천사의 부활로 타격 횟수를 계속 늘릴 수 있습니다.",
      },
      {
        title: "메아리치는 영혼 / 마법공학 소총 / 무해한 허수아비",
        adventures: ["zoe"],
        zoeEvidence: "video",
        condition: "10성 조이 모험",
        priority: "adventure",
        slots: ["R0061", "R0107", "R0121"],
        communitySources: [zoeSource(2, 4, 135), { title: "YouTube", url: "https://www.youtube.com/watch?v=NDI_O9uxy5A" }],
        tip: "마법공학 소총으로 심은 섬광탄 함정이 포로를 맞히도록 적이 전장을 채운 뒤 카드를 뽑게 하세요. 비용 3 이상인 카드를 써서 적 덱을 15장 이하로 줄이면 아군이 +2|+2와 압도를 얻습니다.",
      },
    ],
    powers: [
      pickPower(
        "P0074",
        "매 턴 처음 쓰는 유닛이나 주문이 두 번 발동해 섬광탄 함정을 훨씬 빠르게 쌓을 수 있습니다. 초반 필드 전개와 함정 누적을 동시에 앞당깁니다.",
        true,
      ),
      pickPower(
        "P0642",
        "섬광탄 함정이 터질 때마다 함정에 걸린 적 카드의 일회용 복사본을 비용이 크게 줄어든 상태로 손에 가져옵니다. 상대 자원으로 템포를 뒤집기 좋습니다.",
      ),
      pickPower(
        "P0466",
        "섬광탄 함정으로 전투 밖에서 적 유닛을 처치할 때마다 적 넥서스에 피해 4가 들어갑니다. 별도로 넥서스를 압박할 수단이 부족한 구간에서 게임을 빠르게 끝내기 좋습니다.",
        true,
      ),
      pickPower(
        "P0083",
        "섬광탄 함정이 적 유닛을 처치하지 못하더라도 피해량만큼 공격력을 깎아 냅니다. 공격력이 높은 적을 상대하는 고난도 모험에서 방어 부담을 크게 줄여 줍니다.",
        true,
      ),
      pickPower(
        "P0111",
        "매 라운드 주문 마나를 채워 주므로 아군 전개와 함정 설치 주문을 같은 라운드에 묶어 쓰기 수월합니다.",
      ),
      pickPower(
        "P0113",
        "고급 정보나 챔피언 주문처럼 함정을 심는 주문 비용이 줄어 한 라운드에 더 많은 함정과 드로우를 돌릴 수 있습니다.",
      ),
      pickPower(
        "P0084",
        "대장군의 대책이나 그것도 내가 가져가지로 생성한 카드 비용을 줄여 손패 순환과 마나 효율을 높여 줍니다.",
      ),
      pickPower(
        "P0063",
        "2성 수사 진행과 맞물려 아군을 소환할 때마다 함정 누적과 넥서스 압박을 동시에 챙길 수 있습니다.",
      ),
    ],
    powersNote:
      "우울을 부여하는 효과는 피해 판정을 대체해 약화의 일격과 폭발적 피날레 연계를 끊을 수 있으므로 피하세요. 적 전장이 비었을 때 강제 드로우를 쓰면 섬광탄 함정이 빗나가므로 드로우 주문은 적이 유닛을 낸 뒤에 사용하세요.",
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
