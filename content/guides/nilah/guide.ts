import { zoePost } from "@/content/adventures/zoe-source";
import { edition } from "../edition";
import powerGlossary from "@/content/glossary/powers.generated.json";
import type { PowerPick } from "../types";
import { sources } from "@/content/sources";
import wiki from "@/content/sources/wiki/nilah.json";
import relicGuide from "@/content/sources/runeterra-relics/nilah.json";
import regional from "@/content/sources/dcinside/680511.json";

const glossary = powerGlossary as Record<string, { name: string; effect: string; rarity: string }>;
const pickPower = (id: string, note: string, core = false): PowerPick => {
  const entry = glossary[id];
  return { id, name: entry?.name ?? id, effect: entry?.effect ?? "", rarity: entry?.rarity as PowerPick["rarity"], note, ...(core ? { core: true } : {}) };
};

export default edition(
  {
    revision: { version: "1.2.2", patch: "7.12", reviewedAt: "2026-12-28" },
    overview: {
      headline: "일회용부터 사용하세요",
      intro:
        "카드를 뽑기 전에 손패 자리를 비우고 이번 라운드에 쓸 수 있는 일회용 카드를 복사해 전장을 넓히는 챔피언입니다.",
      win: "카드를 15장 이상 뽑으면 닐라가 레벨 업합니다. 이후 공격할 때마다 급류를 덱에 넣으면서 모든 적 유닛과 적 넥서스에 체력을 1 남기는 피해 2를 함께 입힙니다.",
    },
    tactics: [
      [
        "첫 손패",
        "다음 라운드에 일회용 카드를 뽑아 주는 1비용 당구 사기꾼과 가장 강한 적에게 약점 노출을 거는 2비용 용병을 우선 남기세요. 0비용 집중 주문인 명단은 약점 노출된 적을 최강 아군으로 자유 공격해 끊을 때 유용합니다.",
      ],
      [
        "운영 주의점",
        "뽑은 일회용 카드를 낼 마나가 없으면 라운드 끝에 그대로 사라집니다. 마나가 부족한 라운드에는 급류나 뽑기 주문을 무리하게 쓰지 말고 다음 라운드로 미루세요.",
      ],
    ],
    growth: [
      [
        "2성 수자원 재활용",
        "시작 마나가 1 늘어 1라운드부터 2비용 닐라나 용병을 바로 꺼내며 급류 순환을 시작할 수 있습니다. 일회용 카드가 버려져도 덱에 복사본을 돌려놓고 다음 라운드 일회용 카드를 추가로 뽑으니 뽑기 횟수가 끊기지 않습니다.",
      ],
      [
        "3성 해방된 기쁨 II",
        "라운드마다 복사되는 일회용 유닛이나 주문이 1장에서 2장으로 늘어납니다. 한 라운드에 저비용 일회용 카드를 두 장씩 굴릴 수 있어 전장 전개와 카드 뽑기 속도가 모두 빨라집니다.",
      ],
    ],
    builds: [
      {
        title: "수호자의 서약 / 별 보석 2개",
        condition: "일회용 챔피언 복사",
        priority: "consensus",
        slots: ["R0064", "R0043", "R0043"],
        communitySources: [
          regional,
          { title: relicGuide.title, url: relicGuide.url + "#build-oath-gems" },
        ],
        tip: "닐라를 먼저 내면 수호자의 서약으로 능력치가 두 배인 2레벨 챔피언을 뽑습니다. 별 보석 두 개로 비용이 4 줄어드니 일회용으로 뽑은 챔피언은 복사 횟수가 남아 있을 때 내세요.",
      },
      {
        title: "별에게 선택받은 자 / 감시자의 판금",
        condition: "유물 슬롯 3개",
        priority: "general",
        adventures: ["zoe"],
        zoeEvidence: "guide",
        additionalSources: [zoePost(682082), zoePost(682055), zoePost(682046)],
        zoeTip: "3성 클리어 사례입니다. 보호막이 사라진 뒤 닐라가 버틸 수 있을 때 단검을 닐라에게 쓰세요. 감시자의 판금으로 +3|+3을 얻고 공격력이 10에 이르면 도전자로 적 챔피언을 끌어올 수 있습니다.",
        slots: ["R0058", "R0159", "R0061"],
        tip: "메아리치는 영혼으로 저렴해진 챔피언 주문과 일회용 카드를 연달아 사용하세요. 별에게 선택받은 자의 운명과 증강에 감시자의 판금의 생존 강화까지 더해져 닐라의 능력치가 빠르게 올라갑니다.",
      },
      {
        title: "메아리치는 영혼 / 찾아낸 행운",
        condition: "유물 슬롯 3개",
        priority: "general",
        slots: ["R0061", "R0062", "R0052"],
        tip: "메아리치는 영혼으로 덱에 닐라를 넉넉히 섞어 두고 찾아낸 행운으로 0비용 카드를 뽑아내세요. 닐라를 반복 소환하거나 일회용으로 복사하면 수호자의 보주의 서사급 아이템이 덱 전체에 빠르게 쌓입니다.",
      },
    ],
    powers: [
      pickPower(
        "P0074",
        "매 턴 처음 사용하는 카드를 복사해 닐라의 일회용 복사와 겹치면 한 라운드에 같은 카드를 여러 번 굴릴 수 있습니다.",
        true,
      ),
      pickPower(
        "P0075",
        "라운드마다 마나 보석이 늘어 일회용 카드를 마나 부족으로 흘리지 않고 꾸준히 사용할 수 있습니다.",
      ),
      pickPower(
        "P0084",
        "급류와 생성된 일회용 복사본의 비용을 줄여 뽑기 순환과 전장 전개가 훨씬 부드러워집니다.",
        true,
      ),
      pickPower(
        "P0113",
        "급류를 비롯한 뽑기 주문의 비용을 1 낮춰 초반부터 카드 뽑기 횟수를 빠르게 채울 수 있습니다.",
        true,
      ),
      pickPower(
        "P0111",
        "라운드 시작마다 주문 마나를 회복해 급류나 저비용 주문을 부담 없이 먼저 쓸 수 있습니다.",
      ),
      pickPower(
        "P0104",
        "매 라운드 일회용 단검을 생성해 닐라의 일회용 복사 능력을 안정적으로 발동시킵니다.",
      ),
      pickPower(
        "P0106",
        "비용이 0인 일회용 모조품으로 닐라나 급류를 덱에 섞으면서 일회용 복사까지 함께 챙깁니다.",
      ),
    ],
    powersNote:
      "일회용 카드는 마나가 모자라면 라운드 끝에 사라집니다. 뽑기 수단을 지나치게 늘리기보다 비용 감소나 마나 확보 능력을 함께 챙기세요.",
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
