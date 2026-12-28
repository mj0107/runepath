import { zoeSource } from "@/content/adventures/zoe-source";
import { edition } from "../edition";
import powerGlossary from "@/content/glossary/powers.generated.json";
import type { PowerPick } from "../types";
import { sources } from "@/content/sources";
import wiki from "@/content/sources/wiki/nami.json";
import relicGuide from "@/content/sources/runeterra-relics/nami.json";
import regional from "@/content/sources/dcinside/680511.json";

const glossary = powerGlossary as Record<string, { name: string; effect: string; rarity: string }>;
const pickPower = (id: string, note: string, core = false): PowerPick => {
  const entry = glossary[id];
  return { id, name: entry?.name ?? id, effect: entry?.effect ?? "", rarity: entry?.rarity as PowerPick["rarity"], note, ...(core ? { core: true } : {}) };
};

export default edition(
  {
    revision: { version: "1.1.3", patch: "7.12", reviewedAt: "2026-12-27" },
    overview: {
      headline: "네 번째 주문을 미리 정하세요",
      intro:
        "나미가 나온 뒤 값싼 주문부터 써서 다른 아군을 키우는 덱입니다. 복사할 네 번째 주문의 대상이 남는지도 미리 확인하세요.",
      win: "아군 나미가 전장에 있는 상태에서 주문을 5번 이상 사용하면 레벨 업합니다. 이후 주문을 쓸 때마다 가장 약한 다른 아군에게 부여하는 강화가 +1|+0에서 +2|+1로 바뀌어 아군 능력치가 빠르게 올라갑니다.",
    },
    tactics: [
      [
        "첫 손패",
        "조율로 주문 마나를 보태고 장난이나 1비용 주문을 만들어 주는 문어수달과 산호 괴물을 우선 남기세요. 1비용 즉발 주문인 몸값 재물은 주문 횟수를 채우면서 강화받을 추종자까지 함께 마련할 때 유용합니다.",
      ],
      [
        "운영 주의점",
        "나미는 다른 아군을 강화하므로 전장에 강화받을 유닛을 먼저 세워 두세요. 초반에 남는 마나는 아끼지 말고 주문 마나로 넘겨 두면 나미가 나온 라운드에 주문을 몰아치기 쉽습니다.",
      ],
    ],
    growth: [
      [
        "2성 파도 소환",
        "시작 마나가 1 늘어 1라운드부터 산호 괴물을 내거나 문어수달과 주문을 함께 굴릴 수 있습니다. 게임 시작 시 주문 카드 1장을 추가로 뽑아 초반부터 주문 연계를 시작하기 수월합니다.",
      ],
      [
        "3성 파도를 견디세요 II",
        "1성 효과로 주문을 쓸 때 주문 마나를 1 회복하는 데 더해 매 라운드 네 번째로 쓰는 주문이 한 번 더 발동합니다. 값싼 주문 셋으로 횟수를 채운 뒤 핵심 강화 주문이나 챔피언 주문을 네 번째로 내면 효율이 크게 올라갑니다.",
      ],
    ],
    builds: [
      {
        title: "별에게 선택받은 자 / 용맹의 찬가",
        condition: "유물 슬롯 3개",
        priority: "general",
        slots: ["R0058", "R0037", "R0085"],
        tip: "용맹의 찬가로 얻는 배가된 용기와 각종 강화 주문을 비밀 기술로 두 배씩 적용하세요. 별에게 선택받은 자의 운명과 증강까지 빠르게 쌓여 포착 불가 아군과 함께 단숨에 게임을 끝낼 수 있습니다.",
      },
      {
        title: "메아리치는 영혼 / 대장군의 대책",
        condition: "유물 슬롯 3개",
        priority: "general",
        slots: ["R0061", "R0020", "R0048"],
        tip: "메아리치는 영혼과 대장군의 대책으로 비용이 줄어든 챔피언 주문을 매 라운드 이어 쓰세요. 3성이나 화학공학 복제기로 주문이 두 번 발동할 때는 카드 뽑기로 손패가 타지 않게 미리 공간을 비워 두는 편이 좋습니다.",
      },
      {
        title: "메아리치는 영혼 / 사기 주사위 / 화학공학 복제기",
        adventures: ["zoe"],
        condition: "10성 조이 모험",
        priority: "adventure",
        slots: ["R0061", "R0115", "R0048"],
        communitySources: [zoeSource(1, 3, 490)],
        tip: "사기 주사위로 주문 능력을 찾고 마나 보석 6개부터 저렴해진 챔피언 주문을 복제해, 포로와 변신 챔피언을 끊으며 포착 불가로 밀어붙이세요.",
      },
    ],
    powers: [
      pickPower("P0599", "사용한 주문마다 일회용 복사본이 손에 생겨 네 번째 주문 발동과 아군 강화 속도가 크게 빨라집니다.", true),
      pickPower("P0113", "주문 비용이 1 줄어 나미의 주문 마나 회복과 겹치면 1비용 주문을 마나 손실 없이 계속 돌릴 수 있습니다.", true),
      pickPower("P0111", "매 라운드 주문 마나가 가득 차 나미가 나오기 전부터 주문을 아끼지 않고 운영할 수 있습니다.", true),
      pickPower("P0118", "나미나 가장 약한 아군에게 거는 강화 주문이 동시에 다른 최약 아군에게도 적용돼 전장이 빠르게 커집니다."),
      pickPower("P0114", "집중 주문을 한 번 더 발동시켜 나미의 강화 스택을 쌓고 레벨 업 진행도를 손쉽게 채울 수 있습니다."),
      pickPower("P0059", "값싼 주문을 연달아 쓰는 덱 구조상 적 넥서스 체력을 꾸준히 깎아 마무리 압박을 보탭니다."),
      pickPower("P0325", "손에 든 주문 비용을 매 라운드 줄여 두면 3성 네 번째 주문 복사 타이밍을 잡기 수월합니다."),
    ],
    powersNote: "3성 효과로 네 번째 주문이 한 번 더 발동하고 영혼의 반향까지 겹치면 손패가 빠르게 찹니다. 뽑기 효과가 붙은 주문을 연달아 쓸 때는 핵심 카드가 타지 않게 손패 자리를 미리 비워 두세요.",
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
