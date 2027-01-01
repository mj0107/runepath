import powers from "./powers-2026-12-20.json";

type Locale = "ko" | "en";
type Localized<T = string> = Record<Locale, T>;
type Revision = (string | { before: string; after: string })[];
type ChampionSnapshot = (typeof powers)[number] & {
  revision?: Localized<Revision>;
};

export type ChampionChangeRow = {
  slug: string;
  name: string;
  core: string[];
  others: string[];
  revision?: Revision;
};

type UpdateSection = {
  title: Localized;
  changes: { kind: "추가" | "수정" | "삭제"; text: Localized }[];
  links: { href: string; label: Localized }[];
  champions?: ChampionSnapshot[];
};

const revisions: Partial<Record<string, Localized<Revision>>> = {
  aatrox: {
    ko: [
      "장비를 장착할 저비용 유닛이 부족한 상태에서 장비만 늘리는 능력을 고르면 초반 손패가 말릴 수 있습니다. 이미 내면의 야수 유물을 쓰는 조합이라면 압도를 주는 파괴",
      { before: "(P0071)", after: "" },
      "의 우선도는 낮습니다.",
    ],
    en: [
      "If you already have The Beast Within, give Crush",
      { before: " (P0071)", after: "" },
      " a lower priority.",
    ],
  },
  jayce: {
    ko: [
      "주문술사",
      { before: "(P0113)", after: "" },
      "나 헬리아의 잔재",
      { before: "(P0234)", after: "" },
      "처럼 주문 비용을 1 줄이는 능력은 6비용 주문을 5비용으로 만들어 제이스의 레벨 업",
      { before: " 및", after: "과" },
      " 6비용 이상 주문 시너지가 발동하지 않으므로 피하세요.",
    ],
    en: [
      "Avoid Spellslinger",
      { before: " (P0113)", after: "" },
      " and Vestige of Helia",
      { before: " (P0234)", after: "" },
      ". Reducing a spell to 5 mana prevents 6-cost synergies.",
    ],
  },
  lux: {
    ko: [
      "보석 수급 능력을 먼저 ",
      { before: "집는", after: "고르는" },
      " 편이 안정적입니다.",
    ],
    en: [
      "It’s safer to ",
      { before: "pick", after: "choose" },
      " mana gem powers first.",
    ],
  },
  udyr: {
    ko: [
      "생성 카드 비용을 늘리는 뜻밖의 탄생",
      { before: "(P0485)", after: "" },
      " 같은 변형 규칙이나 아군을 동상에 걸리게 하는 불안감",
      { before: "(P0874)", after: "" },
      "은 태세 전환 운영을 크게 방해합니다.",
    ],
    en: [
      "Misbegotten Creation",
      { before: " (P0485)", after: "" },
      " and Apprehensive",
      { before: " (P0874)", after: "" },
      " disrupt Stance Swap.",
    ],
  },
  "aurelion-sol": {
    ko: [
      "생성 카드의 비용을 높이는 모험 ",
      { before: "변조는", after: "규칙은" },
      " 아우렐리온 솔 운영을 크게 늦추므로 주의해야 합니다.",
    ],
    en: [
      "Watch for adventure ",
      { before: "modifiers", after: "rules" },
      " that raise the cost of created cards.",
    ],
  },
};

export const updates: { date: string; sections: UpdateSection[] }[] = [
  {
    date: "2027-01-01",
    sections: [
      {
        title: {
          ko: "지도에서 선택한 모험이 더 잘 보여요",
          en: "Spot the selected adventure on the map",
        },
        changes: [
          {
            kind: "수정",
            text: {
              ko: "선택한 모험에 금색 테두리와 ‘선택됨’ 표시를 더했어요. 오른쪽에서 보상 패널이 열리면 지도와 모험 목록이 함께 움직여요.",
              en: "A gold border and a Selected label mark your adventure. The map and adventure list move together as the rewards panel slides in from the right.",
            },
          },
        ],
        links: [],
      },
      {
        title: {
          ko: "공용 보너스로 챔피언을 찾을 수 있어요",
          en: "Find champions by shared bonus",
        },
        changes: [
          {
            kind: "추가",
            text: {
              ko: "챔피언 목록에서 다시 받기나 경험치 같은 효과를 고르면 카드에 수치와 적용 지역이 표시돼요. 지역을 고르면 그 지역에 적용되는 보너스만 볼 수 있고 보너스를 누르면 해당 별자리 노드로 이동해요.",
              en: "Choose a shared bonus such as Rerolls or XP to see its value and which regions benefit. Filter by region, then select a bonus to jump to its constellation node.",
            },
          },
        ],
        links: [
          { href: "/?bonus=all", label: { ko: "공용 보너스 보기", en: "Browse shared bonuses" } },
        ],
      },
      {
        title: {
          ko: "패치노트를 한눈에 보기 쉽게 정리했어요",
          en: "Made patch notes easier to scan",
        },
        changes: [
          {
            kind: "수정",
            text: {
              ko: "날짜별 추가, 수정, 삭제 건수를 보여 주고, 각 변경 항목의 유형을 배지로 구분해요.",
              en: "Each date now shows counts for additions, updates and removals, with a labeled badge on every change.",
            },
          },
        ],
        links: [],
      },
      {
        title: {
          ko: "초보자 가이드 메뉴를 더 쉽게 찾을 수 있어요",
          en: "Find the New Player Guide more easily",
        },
        changes: [
          {
            kind: "수정",
            text: {
              ko: "초보자 가이드를 주요 메뉴 첫 번째에 두고, 좁은 화면에서도 메뉴 이름 전체가 보이도록 정리했어요.",
              en: "The New Player Guide is now first in the main menu, and its full name stays visible on narrow screens.",
            },
          },
        ],
        links: [
          { href: "/beginner", label: { ko: "초보자 가이드", en: "New Player Guide" } },
        ],
      },
      {
        title: {
          ko: "처음 시작하는 분을 위한 초보자 가이드가 생겼어요",
          en: "A beginner's guide for new players",
        },
        changes: [
          {
            kind: "추가",
            text: {
              ko: "초반에 무엇부터 키울지, 지역별 추천 챔피언, 상점에서 살 것과 아낄 것, 핵심 유물과 커뮤니티 줄임말을 한 페이지에 정리했어요.",
              en: "One page covers what to build first, starter champions by region, what to buy or save in the shops, core relics, and community shorthand.",
            },
          },
          {
            kind: "추가",
            text: {
              ko: "월드맵에 챔피언 2성 캠페인 12종을 추가했어요. 초보자 가이드의 챔피언 이름을 누르면 해당 캠페인과 확정 유물 보상으로 바로 이동해요.",
              en: "The world map now includes 12 champion 2-star campaigns. Select a champion name in the New Player Guide to jump to its campaign and guaranteed relic reward.",
            },
          },
        ],
        links: [
          { href: "/beginner", label: { ko: "초보자 가이드", en: "New Player Guide" } },
          { href: "/adventures", label: { ko: "월드맵", en: "World map" } },
        ],
      },
      {
        title: {
          ko: "모험 보상 패널을 더 보기 편하게 다듬었어요",
          en: "Polished the adventure reward panel",
        },
        changes: [
          {
            kind: "수정",
            text: {
              ko: "상단 여백과 초상화, 우측 정렬을 맞췄어요. 보상을 모두 체크하거나 해제해도 아래 내용이 밀리지 않아요.",
              en: "Header spacing, portrait, and right-edge alignment are cleaner, and checking or clearing rewards no longer shifts the content below.",
            },
          },
        ],
        links: [{ href: "/adventures", label: { ko: "월드맵", en: "World map" } }],
      },
      {
        title: {
          ko: "월드맵에서 모험 보상을 확인하고 기록할 수 있어요",
          en: "Explore and track rewards on the world map",
        },
        changes: [
          {
            kind: "추가",
            text: {
              ko: "왼쪽 위 아이콘을 눌러 세계 모험 24개와 악몽 5개를 골라 보세요. 지역을 확대하고 보스를 누르면 클리어 조건과 단계별 보상을 볼 수 있어요.",
              en: "Use the icon in the top left to switch between 24 World Adventures and 5 Nightmares. Select a region and a boss to see the clear requirements and rewards for each step.",
            },
          },
          {
            kind: "추가",
            text: {
              ko: "받은 보상을 체크하면 이 브라우저에 기록이 남아요. 재화와 보상 지역을 선택하거나 아직 받지 않은 보상만 모아 볼 수 있어요.",
              en: "Check off rewards to save your progress in this browser. Filter by resource or reward region, or show only unclaimed rewards.",
            },
          },
          {
            kind: "추가",
            text: {
              ko: "챔피언 별자리에서 재화를 누르면 해당 재화를 얻을 수 있는 모험을 찾을 수 있어요.",
              en: "Select a resource in a champion's constellation to find adventures that offer it.",
            },
          },
        ],
        links: [{ href: "/adventures", label: { ko: "월드맵", en: "World map" } }],
      },
      {
        title: { ko: "조이 모험의 칭호 보상을 고쳤어요", en: "Corrected Zoe's title rewards" },
        changes: [
          {
            kind: "수정",
            text: {
              ko: "챔피언 3명으로 클리어하면 만능 파편 500개와 친구 칭호를 함께 받아요. 챔피언 61명으로 클리어하면 초월체 칭호를 받아요.",
              en: "Clear the adventure with 3 champions to earn the Friend title and 500 Wild Fragments. Clear it with 61 champions to earn the Ascended title.",
            },
          },
        ],
        links: [{ href: "/adventures/zoe", label: { ko: "조이 모험", en: "Zoe adventure" } }],
      },
    ],
  },
  {
    date: "2026-12-31",
    sections: [
      {
        title: { ko: "조이 모험에서 챔피언을 검색할 수 있어요", en: "Search for champions in the Zoe adventure" },
        changes: [
          {
            kind: "추가",
            text: {
              ko: "지역을 고른 뒤 챔피언 이름이나 초성으로 공략을 찾아보세요. 능력 / 유물 / 룬의 효과는 물론 운영 팁에 나오는 카드와 아이템도 마우스를 올리거나 터치해서 확인할 수 있어요.",
              en: "Search by champion name, initials or alias and filter by region. Hover over or tap powers, relics, runes, cards and items in the guide to see their effects.",
            },
          },
        ],
        links: [{ href: "/adventures/zoe", label: { ko: "조이 모험", en: "Zoe adventure" } }],
      },
    ],
  },
  {
    date: "2026-12-28",
    sections: [
      {
        title: { ko: "조이 모험 추천 순서를 바꿨어요", en: "Updated Zoe build recommendations" },
        changes: [
          {
            kind: "수정",
            text: {
              ko: "조이 모험 공략과 클리어 영상을 대조해 조합을 추가했어요. 여러 공략에서 추천한 조합을 먼저 보여 주고, 조합마다 어떤 자료를 참고했는지 표시했어요.",
              en: "We added builds after comparing Zoe guides and clear videos. Builds recommended by multiple guides appear first, and each build now shows what supports it.",
            },
          },
          {
            kind: "수정",
            text: {
              ko: "잔나가 비용을 줄이는 카드와 숨겨진 고서가 주문 마나를 채우는 조건을 바로잡았어요. 다리우스 공략에는 지원 챔피언으로 포로를 상대하는 방법을 추가했어요.",
              en: "We corrected which cards Janna discounts and when Hidden Tome refills spell mana. The Darius guide now explains how to fight Poros with your support champion.",
            },
          },
        ],
        links: [{ href: "/adventures/zoe", label: { ko: "조이 모험", en: "Zoe adventure" } }],
      },
    ],
  },
  {
    date: "2026-12-27",
    sections: [
      {
        title: {
          ko: "챔피언 90명의 조이 모험 공략을 모았어요",
          en: "10★ Zoe builds for all 90 champions",
        },
        changes: [
          {
            kind: "추가",
            text: {
              ko: "조이 모험에서 유물 조합 108개와 운영법을 확인할 수 있어요. 조합마다 출처를 달고 커뮤니티 공략표에 기록이 있으면 사용 인원과 별 등급 예시도 표시했어요.",
              en: "Browse 108 relic builds with tips and sources. Builds from the community sheet also show how many players reported them and an example star level.",
            },
          },
          {
            kind: "수정",
            text: {
              ko: "7.12 패치 이후 공허 태생 껍질로 챔피언 자신의 불사를 다시 얻을 수 없어요. 쉬바나, 그웬, 누누와 윌럼프, 케이틀린, 벡스는 반복 부활에 의존하지 않는 조합으로 교체했어요. 애니비아는 수호 천사의 부활 조건을 명시했어요.",
              en: "Since patch 7.12, Voidborne Carapace can no longer copy the champion’s own Deathless. We replaced five builds for Shyvana, Gwen, Nunu & Willump, Caitlyn and Vex, and clarified how Guardian Angel works for Anivia.",
            },
          },
        ],
        links: [
          { href: "/adventures/zoe", label: { ko: "10성 조이 모험", en: "10★ Zoe adventure" } },
        ],
      },
    ],
  },
  {
    date: "2026-12-26",
    sections: [
      {
        title: {
          ko: "10성 조이 모험에 쓸 유물 조합을 모았어요",
          en: "Relic builds for the 10★ Zoe adventure",
        },
        changes: [
          {
            kind: "추가",
            text: {
              ko: "모험 메뉴에서 월드맵을 열고 타곤의 조이 표식을 누르면 특별 규칙, 보스 능력과 클리어 횟수별 보상이 나와요. 지역별로 필터링해 챔피언별 유물 조합과 운영법을 한눈에 볼 수 있어요.",
              en: "Open the world map under Adventures and select Zoe in Targon to see the rules, boss powers, and rewards for each clear. Filter by region to view each champion’s relic builds and tips at a glance.",
            },
          },
          {
            kind: "추가",
            text: {
              ko: "애니 공략에 3성 재소환 조합을, 조이 공략에 신비로운 유성으로 적을 소멸시키는 조합을 추가했어요.",
              en: "Annie’s guide now includes a 3★ resummon build. Zoe’s new Spellslinger build uses Arcane Comet to obliterate enemies.",
            },
          },
        ],
        links: [
          { href: "/adventures", label: { ko: "월드맵", en: "World map" } },
          { href: "/adventures/zoe", label: { ko: "10성 조이 모험", en: "10★ Zoe adventure" } },
          { href: "/champions/zoe#relics", label: { ko: "조이 공략", en: "Zoe guide" } },
        ],
      },
      {
        title: {
          ko: "공략의 툴팁과 아이콘을 다듬었어요",
          en: "Guide tooltips and icons",
        },
        changes: [
          {
            kind: "수정",
            text: {
              ko: "Tab 키로 카드 이름을 선택할 때 화면이 자동으로 스크롤돼도 툴팁이 닫히지 않아요. 버튼과 링크의 화살표, 유물 선택 표시를 아이콘으로 바꿨어요.",
              en: "When you tab to a card name, its tooltip now stays open as the page scrolls into place. We also replaced text arrows and check marks with icons on buttons, links and selected relics.",
            },
          },
        ],
        links: [],
      },
      {
        title: {
          ko: "럭스와 럭스: 광명에 킨코우 전통 조합을 추가했어요",
          en: "New Kinkou Tradition builds for Lux and Lux: Illuminated",
        },
        changes: [
          {
            kind: "추가",
            text: {
              ko: "럭스는 황금빛 방패로 결집하면서 마나를 회복해요. 럭스: 광명은 광명 요정의 지원으로 보호막을 얻을 때 무작위 키워드도 얻어요.",
              en: "Lux can refill mana while Rallying with Golden Aegis. Lux: Illuminated gains a random keyword when Luminosprite shares Barrier with her.",
            },
          },
        ],
        links: [
          { href: "/champions/lux", label: { ko: "럭스 공략", en: "Lux guide" } },
          { href: "/champions/lux-illuminated", label: { ko: "럭스: 광명 공략", en: "Lux: Illuminated guide" } },
        ],
      },
    ],
  },
  {
    date: "2026-12-25",
    sections: [
      {
        title: {
          ko: "공통 추천 전설 능력을 따로 모았어요",
          en: "Legendary powers for all champions",
        },
        changes: [
          {
            kind: "수정",
            text: {
              ko: "챔피언별 추천 목록 아래에서 복제와 완벽한 마나순환을 펼쳐 보세요. 두 능력의 활용법과 어떤 상황에서 다른 능력을 먼저 고르면 좋을지 정리했어요.",
              en: "Expand the section below each champion’s recommendations to see how to use Duplicate and Perfected Manaflow and when to prioritize other powers.",
            },
          },
        ],
        links: [],
      },
      {
        title: {
          ko: "나서스 첫 손패 추천을 바꿨어요",
          en: "Updated Nasus’s mulligan advice",
        },
        changes: [
          {
            kind: "수정",
            text: {
              ko: "태양 원판 수호병을 추천에서 빼고 바카이 사신과 탈진으로 초반에 적을 처치하는 법을 설명했어요.",
              en: "We removed Defenders of the Sun Disc from the mulligan recommendations and explained how to use Baccai Reaper and Exhaust to get early Slays.",
            },
          },
        ],
        links: [
          {
            href: "/champions/nasus",
            label: { ko: "나서스 공략", en: "Nasus guide" },
          },
        ],
      },
      {
        title: {
          ko: "제라스의 명소 파괴 효과와 초반 추천을 수정했어요",
          en: "Updated Xerath’s landmark tips, mulligan and recommended powers",
        },
        changes: [
          {
            kind: "수정",
            text: {
              ko: "적 유닛이 없어도 1성부터 별 능력이 적 넥서스에 피해를 3 입히고, 3레벨 제라스도 피해를 5 입힌다는 설명을 덧붙였어요.",
              en: "We clarified that when there are no enemy units, Xerath’s star power deals 3 damage to the enemy Nexus from 1 star onward. At level 3, Xerath also deals 5 damage to the Nexus.",
            },
          },
          {
            kind: "삭제",
            text: {
              ko: "첫 손패 추천에서 황무지를 걷는 자를 빼고, 일반 추천 능력에서 탈리야의 재생한 돌과 무른 돌을 뺐어요.",
              en: "We removed Waste Walker from the mulligan recommendations and Taliyah’s Recycled Stone and Supple Stone from the general power recommendations.",
            },
          },
        ],
        links: [
          {
            href: "/champions/xerath",
            label: { ko: "제라스 공략", en: "Xerath guide" },
          },
        ],
      },
      {
        title: {
          ko: "영혼의 꽃 티모 추천 능력에서 단검 투척을 뺐어요",
          en: "We removed Bouncing Blades from Spirit Blossom Teemo’s recommended powers",
        },
        changes: [
          {
            kind: "삭제",
            text: {
              ko: "버섯 확산 룬을 쓰면 단검으로 적 넥서스에 피해를 1 입혀 독버섯 1장을 심을 수 있어요. 하지만 단검은 빼앗은 카드가 아니라서 2성 능력으로 독버섯 3장을 더 심을 수는 없어요. 매번 마나 1을 써야 하고 손에 단검이 남아 있으면 함정으로 얻을 복사본을 놓칠 수도 있어요.",
              en: "With Puffcap Proliferation, dealing 1 damage to the enemy Nexus with Blade's Edge plants 1 Poison Puffcap. Blade's Edge isn’t a stolen card, so it won’t plant the 3 extra Puffcaps from Teemo’s 2-star power. Each copy costs 1 mana to play and can take up the last slot in your hand when a trap would give you a copy of an enemy card.",
            },
          },
        ],
        links: [
          {
            href: "/champions/spirit-blossom-teemo",
            label: { ko: "영혼의 꽃 티모 공략", en: "Spirit Blossom Teemo guide" },
          },
        ],
      },
      {
        title: {
          ko: "공략은 어떻게 쓰나요?",
          en: "How are guides written?",
        },
        changes: [
          {
            kind: "추가",
            text: {
              ko: "이제 출처 파일을 내려받지 않아도 페이지 하단에서 게임 데이터의 출처와 공략 작성 과정을 확인할 수 있어요.",
              en: "We replaced the download link in the footer with a summary of where game data comes from and how guides are written.",
            },
          },
        ],
        links: [],
      },
      {
        title: {
          ko: "챔피언과 유물 이미지를 미리 불러와요",
          en: "Champion and relic lists load more images in advance",
        },
        changes: [
          {
            kind: "수정",
            text: {
              ko: "목록을 열면 챔피언은 처음 18장까지, 유물은 처음 12개까지 이미지를 바로 불러와요. 챔피언 초상화가 뜨기 전에는 카드 안쪽이 금색으로 깜빡이지 않도록 어두운 배경을 깔았어요.",
              en: "The first 18 champion portraits and 12 relic icons start loading as soon as you open each list. Champion cards now show a dark background to prevent a flash of gold while portraits load.",
            },
          },
        ],
        links: [
          { href: "/", label: { ko: "챔피언 목록", en: "Champions" } },
          { href: "/relics", label: { ko: "유물 도감", en: "Relics" } },
        ],
      },
    ],
  },
  {
    date: "2026-12-24",
    sections: [
      {
        title: {
          ko: "추천 유물 조합을 세 개까지 먼저 보여 드려요",
          en: "Champion guides now show up to three builds first",
        },
        changes: [
          {
            kind: "추가",
            text: {
              ko: "챔피언 90명의 유물 조합 214개를 정리했어요. 여러 공략에서 공통으로 추천하는 조합이 있으면 먼저 보여 드려요. 나머지 조합은 목록을 펼쳐서 볼 수 있어요.",
              en: "We reviewed 214 relic builds across all 90 champions. Builds recommended by multiple sources appear first. Expand the list to see the rest.",
            },
          },
          {
            kind: "수정",
            text: {
              ko: "애니와 아트록스 공략의 유물 조합 출처에서 작성자 닉네임을 빼고 원문 링크는 유지했어요.",
              en: "Annie and Aatrox’s relic builds still link to the original comments without displaying usernames.",
            },
          },
        ],
        links: [
          {
            href: "/champions/annie",
            label: { ko: "애니 공략", en: "Annie guide" },
          },
        ],
      },
      {
        title: {
          ko: "아우렐리온 솔의 첫 손패와 추천 유물 조합을 다듬었어요",
          en: "Updated Aurelion Sol’s mulligan and relic builds",
        },
        changes: [
          {
            kind: "수정",
            text: {
              ko: "첫 손패에서 챔피언과 무한 목도를 우선 남기도록 추천하고 유물 조합을 서사급과 희귀급으로 나눴어요.",
              en: "The guide now recommends keeping champions and Behold the Infinite and groups relic builds by rarity.",
            },
          },
        ],
        links: [
          {
            href: "/champions/aurelion-sol",
            label: { ko: "아우렐리온 솔 공략", en: "Aurelion Sol guide" },
          },
        ],
      },
      {
        title: {
          ko: "스웨인 6성의 효과와 투자 순서를 정리했어요",
          en: "Clarified Swain’s 6-star effect and upgrade order",
        },
        changes: [
          {
            kind: "수정",
            text: {
              ko: "스웨인을 3성까지 키운 뒤 6성을 추천하는 이유를 설명했어요.",
              en: "Explained why Swain’s 6-star power is recommended right after reaching 3 stars.",
            },
          },
        ],
        links: [
          {
            href: "/champions/swain",
            label: { ko: "스웨인 공략", en: "Swain guide" },
          },
        ],
      },
      {
        title: {
          ko: "추천 능력에서 우루미 방패를 뺐어요",
          en: "Removed Urumi Shield from recommended powers",
        },
        changes: [
          {
            kind: "삭제",
            text: {
              ko: "6.5 패치에서 사라진 우루미 방패를 스웨인, 아크샨, 애니, 애니비아 공략에서 뺐어요.",
              en: "Removed Urumi Shield, which was retired in patch 6.5, from the Swain, Akshan, Annie and Anivia guides.",
            },
          },
        ],
        links: [],
      },
      {
        title: {
          ko: "주의사항에서도 능력 효과를 확인할 수 있어요",
          en: "Power tooltips in caution notes",
        },
        changes: [
          {
            kind: "추가",
            text: {
              ko: "아트록스와 아지르 등 챔피언 9명의 공략에서 주의사항에 나온 능력 이름에 마우스를 올리거나 누르면 효과가 표시돼요.",
              en: "Hover over or tap a power name in the caution notes to see its effect in nine guides, including Aatrox and Azir.",
            },
          },
          {
            kind: "수정",
            text: {
              ko: "영어 공략 5개에서 설명만 있던 능력에 이름을 덧붙였어요.",
              en: "Added missing power names to five English guides.",
            },
          },
        ],
        links: [
          {
            href: "/champions/azir",
            label: { ko: "아지르 공략", en: "Azir guide" },
          },
        ],
      },
      {
        title: {
          ko: "아트록스 추천 능력에서 과도한 준비를 뺐어요",
          en: "Removed Overprepared from Aatrox’s recommended powers",
        },
        changes: [
          {
            kind: "수정",
            text: {
              ko: "2성부터는 다르킨 장비 두 장을 받고 시작해요. 저비용 유닛이 부족할 때 과도한 준비를 피해야 하는 이유를 주의사항에 적었어요.",
              en: "At 2 stars, Aatrox starts with two pieces of Darkin Equipment. The guide now explains why to skip Overprepared when you’re short on cheap units.",
            },
          },
        ],
        links: [
          {
            href: "/champions/aatrox",
            label: { ko: "아트록스 공략", en: "Aatrox guide" },
          },
        ],
      },
    ],
  },
  {
    date: "2026-12-23",
    sections: [
      {
        title: {
          ko: "아트록스 공략에 별벼림 건틀릿 조합을 추가했어요",
          en: "Added a Starforged Gauntlets build to the Aatrox guide",
        },
        changes: [
          {
            kind: "추가",
            text: {
              ko: "다르킨의 검이 없을 때는 빛나는 구로 바꿔도 시작 마나를 1 더 얻을 수 있어요.",
              en: "If you don’t have The Darkin Blade, equip Luminous Orb to get the same extra starting mana.",
            },
          },
          {
            kind: "수정",
            text: {
              ko: "숨겨진 고서로 주문 마나를 채워 세계의 종결자를 쓰는 방법을 덧붙였어요.",
              en: "Explained how to use Hidden Tome to refill spell mana for World Ender.",
            },
          },
        ],
        links: [
          {
            href: "/champions/aatrox",
            label: { ko: "아트록스 공략", en: "Aatrox guide" },
          },
        ],
      },
      {
        title: {
          ko: "공략 본문에서도 추천 능력 툴팁을 볼 수 있어요",
          en: "Recommended power tooltips in guide text",
        },
        changes: [
          {
            kind: "추가",
            text: {
              ko: "본문에 나오는 추천 능력에 마우스를 올리면 효과를 보고 추천 능력 목록으로 바로 이동할 수 있어요.",
              en: "Hover recommended powers mentioned in a guide to check their effects and jump straight to the recommended powers section.",
            },
          },
          {
            kind: "수정",
            text: {
              ko: "‘거대한 반향’에서 ‘거대’만 키워드로 잡히던 툴팁 오탐을 고쳤어요.",
              en: "Fixed tooltips misreading parts of power names such as Titanic inside Titanic Wake.",
            },
          },
        ],
        links: [
          {
            href: "/champions/darius",
            label: { ko: "다리우스 공략", en: "Darius guide" },
          },
        ],
      },
      {
        title: {
          ko: "다리우스 공략에 거대한 반향과 속임수 덱 조합을 추가했어요",
          en: "Added Titanic Wake and a Stacked Deck build to the Darius guide",
        },
        changes: [
          {
            kind: "추가",
            text: {
              ko: "사기 주사위로 어떤 능력을 찾을지, 지원 챔피언을 중심으로 싸울 때 어떤 유물을 쓸지 정리했어요.",
              en: "See which powers to reroll for with Loaded Dice and which relics to equip when your support champion leads the attack.",
            },
          },
          {
            kind: "수정",
            text: {
              ko: "능력과 유물 설명을 실제 게임 효과에 맞게 다듬었어요.",
              en: "Tightened ability and relic descriptions to match their in-game effects.",
            },
          },
        ],
        links: [
          {
            href: "/champions/darius",
            label: { ko: "다리우스 공략", en: "Darius guide" },
          },
        ],
      },
      {
        title: {
          ko: "챔피언 공략의 한국어 문장을 자연스럽게 다듬었어요",
          en: "Polished the Korean champion guides",
        },
        changes: [
          {
            kind: "수정",
            text: {
              ko: "챔피언 90개의 공략 문장을 점검해 73명의 어색한 표현 154건을 고쳤어요.",
              en: "Reviewed 90 guides and revised 154 passages across 73 champions.",
            },
          },
        ],
        links: [{ href: "/", label: { ko: "챔피언 목록", en: "Champions" } }],
      },
      {
        title: {
          ko: "챔피언 공략을 열 때 발생하던 오류를 고쳤어요",
          en: "Fixed a navigation error when opening champion guides",
        },
        changes: [
          {
            kind: "수정",
            text: {
              ko: "한국어와 영어 페이지에서 공략을 불러오는 동안 안내 문구가 보여요.",
              en: "Both Korean and English pages now show a message while the guide loads.",
            },
          },
        ],
        links: [],
      },
      {
        title: {
          ko: "패치노트에서 같은 날 변경을 주제별로 나눠 볼 수 있어요",
          en: "Group same-day patch notes by topic",
        },
        changes: [
          {
            kind: "수정",
            text: {
              ko: "하루에 성격이 다른 변경이 여러 개 있을 때 주제별 제목과 관련 링크를 나눠서 보여 줘요.",
              en: "When multiple updates land on the same day, each topic now has its own heading and related links.",
            },
          },
        ],
        links: [],
      },
      {
        title: {
          ko: "챔피언 15명의 추천 능력에 ‘떴다, 징크스!’를 추가했어요",
          en: "Added Get Jinxed! to 15 champion guides",
        },
        changes: [
          {
            kind: "추가",
            text: {
              ko: "스웨인, 애니, 진, 럭스, 베이가 등 챔피언 15명의 추천 능력에 ‘떴다, 징크스!’를 추가했어요.",
              en: "Added Get Jinxed! to the recommended powers for 15 champions, including Swain, Annie, Jhin, Lux and Veigar.",
            },
          },
        ],
        links: [],
      },
      {
        title: {
          ko: "휴대폰에서도 지역을 한 번에 선택할 수 있어요",
          en: "Filter champions by region with one tap on mobile",
        },
        changes: [
          {
            kind: "수정",
            text: {
              ko: "챔피언 목록에 모든 지역 버튼이 한눈에 보여요. 선택한 지역을 다시 누르면 지역 필터가 풀려요.",
              en: "All region buttons are now visible at once. Tap the selected region again to clear the region filter.",
            },
          },
        ],
        links: [{ href: "/", label: { ko: "챔피언 목록", en: "Champions" } }],
      },
    ],
  },
  {
    date: "2026-12-21",
    sections: [
      {
        title: {
          ko: "영어 공략과 언어 전환을 추가했어요",
          en: "English guides and language switching",
        },
        changes: [
          {
            kind: "추가",
            text: {
              ko: "메뉴에서 EN을 누르면 같은 페이지를 영어로 볼 수 있어요. 챔피언 이름은 한국어와 영어로 검색할 수 있어요.",
              en: "Use the language toggle in the menu to view any page in Korean or English. You can search for champions in either language.",
            },
          },
          {
            kind: "수정",
            text: {
              ko: "영어 페이지에서 잘못된 주소를 열면 영어로 안내하고 영어 챔피언 목록으로 돌아갈 수 있어요.",
              en: "Invalid links under /en now show an English error page with a link back to the English champion list.",
            },
          },
          {
            kind: "수정",
            text: {
              ko: "언어를 바꿀 때 보던 스크롤 위치가 유지돼요.",
              en: "Switching languages now keeps your scroll position.",
            },
          },
        ],
        links: [],
      },
      {
        title: {
          ko: "추천 유물을 게임 화면처럼 배치하고 조합을 보강했어요",
          en: "In-game relic layouts and expanded builds",
        },
        changes: [
          {
            kind: "추가",
            text: {
              ko: "성급에 따라 추천 유물이 달라지는 공략에서 조합별 추천 이유를 비교할 수 있어요. 베인은 6성 능력을 찍기 전에는 공포분쇄 도끼를, 찍은 뒤에는 숨겨진 고서를 추천해요.",
              en: "Compare builds before and after unlocking a star. For example, Vayne switches from Fear-Cleaving Axe to Hidden Tome at six stars.",
            },
          },
          {
            kind: "추가",
            text: {
              ko: "조합 버튼에서 유물 세 개를 모두 볼 수 있어요. 유물을 바꾸면 버튼의 아이콘과 등급별 개수도 함께 바뀌어요.",
              en: "Build buttons show all three relics. Swapping relics also updates the icons and rarity counts.",
            },
          },
          {
            kind: "추가",
            text: {
              ko: "블라디미르와 킨드레드는 교체 버튼을 누르면 해당 슬롯에 장착할 수 있는 유물이 보여요. 킨드레드는 같은 소환 유물을 두 번 고를 수 있어요.",
              en: "Vladimir and Kindred have a swap menu for each customizable slot. Kindred can equip two copies of the same summon relic.",
            },
          },
          {
            kind: "수정",
            text: {
              ko: "유물 사이 간격을 줄이고 이름 아래에 등급과 효과를 표시했어요. 글자를 크게 키우면 설명이 아이콘 아래로 내려가요.",
              en: "Relic names now sit above their rarity and effect. Text wraps under the icons at larger font sizes.",
            },
          },
          {
            kind: "수정",
            text: {
              ko: "유물 도감에서 챔피언별 추천 유물 세 개의 이름을 아이콘 순서대로 볼 수 있어요.",
              en: "The relic directory now lists relics in the same order as their icons.",
            },
          },
          {
            kind: "수정",
            text: {
              ko: "유미의 조합 버튼에 추천 성급을 표시했어요. 마나순환을 찍기 전과 후에 어떤 유물을 왜 추천하는지 나눠서 설명했어요.",
              en: "Yuumi’s builds show recommended star levels and explain which relics to use before and after Manaflow.",
            },
          },
        ],
        links: [
          {
            href: "/champions/vayne",
            label: { ko: "베인 공략", en: "Vayne guide" },
          },
          {
            href: "/champions/kaisa",
            label: { ko: "카이사 공략", en: "Kai'Sa guide" },
          },
          {
            href: "/champions/yuumi",
            label: { ko: "유미 공략", en: "Yuumi guide" },
          },
          {
            href: "/champions/vladimir",
            label: { ko: "블라디미르 공략", en: "Vladimir guide" },
          },
          {
            href: "/champions/kindred",
            label: { ko: "킨드레드 공략", en: "Kindred guide" },
          },
        ],
      },
      {
        title: {
          ko: "툴팁과 검색 설명, 패치노트 정리를 다듬었어요",
          en: "Tooltip fixes, search snippets and patch notes",
        },
        changes: [
          {
            kind: "수정",
            text: {
              ko: "유물이나 룬을 장착하는 문장에서 아이템 ‘장착’ 툴팁이 잘못 뜨지 않도록 고쳤어요.",
              en: "Fixed Equip tooltips appearing when referring to relics or runes.",
            },
          },
          {
            kind: "수정",
            text: {
              ko: "‘마나 보석’에 ‘보석’ 카드 설명이 뜨던 문제를 고쳤어요.",
              en: "Mana Gem no longer triggers the Gem card tooltip.",
            },
          },
          {
            kind: "수정",
            text: {
              ko: "검색 결과에서 챔피언별 운영법을 미리 볼 수 있도록 공략마다 다른 설명을 넣었어요.",
              en: "Each guide now has a search description that highlights the champion’s game plan.",
            },
          },
          {
            kind: "수정",
            text: {
              ko: "날짜별로 패치노트를 추가, 수정, 삭제 순으로 정리했어요.",
              en: "Each day’s patch notes now list additions first, followed by updates and removals.",
            },
          },
        ],
        links: [],
      },
    ],
  },
  {
    date: "2026-12-20",
    sections: [
      {
        title: {
          ko: "챔피언 90명의 공략에 추천 능력을 추가했어요",
          en: "Recommended powers for all 90 champions",
        },
        changes: [
          {
            kind: "추가",
            text: {
              ko: "공략 목차에서 ‘능력’을 누르면 추천 능력의 효과와 등급을 볼 수 있어요. 먼저 고르면 좋은 능력에는 ‘핵심’ 표시를 붙였어요.",
              en: "Open Powers to see effects and rarities. Core picks appear first.",
            },
          },
          {
            kind: "수정",
            text: {
              ko: "휴대폰에서 누르기 어려웠던 공략 목차의 버튼을 키우고, 항목이 길면 다음 줄로 넘어가게 했어요.",
              en: "Guide navigation now has larger touch targets and more space for long labels.",
            },
          },
          {
            kind: "삭제",
            text: {
              ko: "공략 출처 목록에서 게임 데이터 파일로 연결되던 링크를 뺐어요.",
              en: "Removed direct links to game data files from the sources list.",
            },
          },
        ],
        champions: powers.map((row) => ({
          ...row,
          revision: revisions[row.slug],
        })),
        links: [],
      },
    ],
  },
  {
    date: "2026-12-19",
    sections: [
      {
        title: {
          ko: "챔피언 공략과 유물 도감을 열었어요",
          en: "Champion guides and relic directory launched",
        },
        changes: [
          {
            kind: "추가",
            text: {
              ko: "챔피언을 고르면 첫 손패에 남길 카드부터 모험 운영법, 추천 유물 조합까지 한곳에서 볼 수 있어요.",
              en: "Browse mulligan advice, strategy tips and relic builds for each champion.",
            },
          },
          {
            kind: "추가",
            text: {
              ko: "공략에 나온 별자리 능력을 누르면 지도에서 해당 별의 위치를 찾을 수 있어요. 카드와 키워드 설명도 본문에서 바로 볼 수 있어요.",
              en: "Select a star power to locate it on the map. Open card and keyword descriptions within the guide.",
            },
          },
          {
            kind: "추가",
            text: {
              ko: "유물 도감에서 이름으로 검색하거나 등급별로 모아 보세요. 유물을 고르면 어떤 챔피언에게 잘 맞는지 알 수 있어요.",
              en: "Search by name or filter by rarity to see which champions use a relic.",
            },
          },
        ],
        links: [
          { href: "/", label: { ko: "챔피언 목록", en: "Champions" } },
          { href: "/relics", label: { ko: "유물 도감", en: "Relics" } },
        ],
      },
    ],
  },
];
