import { currentPatch } from "@/app/catalog";
import { resourceIcons as icons } from "@/app/resource-icons";
import type { RegionCode } from "@/content/adventures/rewards";

export type Locale = "ko" | "en";
export type L<T = string> = Record<Locale, T>;

export type GuideSectionId =
  | "roadmap"
  | "systems"
  | "regions"
  | "shops"
  | "relics"
  | "tips"
  | "glossary";

export const beginnerReviewedAt = "2027-01-01";

export const guideSections: readonly { id: GuideSectionId; label: L }[] = [
  { id: "roadmap", label: { ko: "초반 진행", en: "Roadmap" } },
  { id: "systems", label: { ko: "성장/재화", en: "Progression" } },
  { id: "regions", label: { ko: "지역별 추천", en: "By region" } },
  { id: "shops", label: { ko: "상점 가이드", en: "Shops" } },
  { id: "relics", label: { ko: "핵심 유물", en: "Relics" } },
  { id: "tips", label: { ko: "실전 팁", en: "Tips" } },
  { id: "glossary", label: { ko: "줄임말 사전", en: "Glossary" } },
];

export const beginnerMeta = {
  title: {
    ko: "초보자 가이드",
    en: "New Player Guide",
  },
  description: {
    ko: "챔피언의 길 입문자를 위해 초반 진행 순서, 지역별 추천 챔피언, 상점 구매 우선순위, 핵심 유물과 줄임말을 정리했습니다.",
    en: "A scannable Path of Champions starter guide covering progression order, F2P champions per region, Glory Store and Emporium priorities, core relics, and shorthand.",
  },
  heading: {
    ko: "챔피언의 길 초보자 가이드",
    en: "Path of Champions New Player Guide",
  },
  lead: {
    ko: `${currentPatch} 패치 기준으로 무과금과 소과금 입문자가 헤매지 않고 세계 모험과 영광 상점까지 가는 길을 한눈에 정리했습니다.`,
    en: `A clear Patch ${currentPatch} path for F2P and low-spend players to clear world adventures and reach endgame shops.`,
  },
  quickTipsTitle: {
    ko: "시작 전 추천 설정",
    en: "Quick settings",
  },
  quickTips: [
    {
      label: { ko: "전투 속도 4배", en: "4x speed" },
      text: {
        ko: "설정 > 화면에서 4배로 올리기",
        en: "Settings > Display > 4x speed",
      },
    },
    {
      label: { ko: "PC 단축키", en: "PC keys" },
      text: {
        ko: "Space 확인 / A 전체 공격",
        en: "Space confirm / A attack all",
      },
    },
    {
      label: { ko: "자동 패스 켜기", en: "Auto-pass on" },
      text: {
        ko: "초반엔 켜 두고 고난도에서만 끄기",
        en: "Keep on early; toggle off late-game",
      },
    },
  ] as const,
};

export const quickSummary = [
  {
    label: { ko: "초반 1순위", en: "First priority" },
    value: { ko: "징크스 2~3성 + 가렌 2성", en: "Jinx 2–3★ + Garen 2★" },
    detail: {
      ko: "난폭한 말괄량이의 폭발력을 바로 확보하세요.",
      en: "Grab The Loose Cannon's Payload right away.",
    },
  },
  {
    label: { ko: "상점 철칙", en: "Shop rules" },
    value: { ko: "별가루 3,000 / 영광 600", en: "3,000 Stardust / 600 Glory" },
    detail: {
      ko: "매달 골드 유물함과 매주 뜨는 전용 유물에 대비해 두세요.",
      en: "Bank for monthly Gold Reliquary and weekly Signature relics.",
    },
  },
  {
    label: { ko: "핵심 성장 기준", en: "Key power spikes" },
    value: { ko: "2성 / 5성, Lv. 20 / 30", en: "2★ / 5★, Lv. 20 / 30" },
    detail: {
      ko: "시작 마나 +1과 챔피언 확정 드로우가 전환점입니다.",
      en: "+1 starting mana and guaranteed champion draw.",
    },
  },
] as const;

export const roadmapSteps = [
  {
    step: "1",
    title: {
      ko: "튜토리얼과 징크스 2~3성",
      en: "Tutorials and Jinx 2–3★",
    },
    badge: { ko: "첫 주 목표", en: "Week 1" },
    goal: {
      ko: "파편을 징크스 한 명에게 먼저 모아 초반 세계 모험을 뚫으세요.",
      en: "Invest early fragments into Jinx first to breeze through early runs.",
    },
    points: [
      {
        ko: "챕터와 일일 퀘스트를 따라가면 전설 레벨 16까지 자연스럽게 오릅니다.",
        en: "Chapter and daily quests take you smoothly to Legend Level 16.",
      },
      {
        ko: "만능 파편은 여러 챔피언을 열기보다 주력 한 명 2성(시작 마나 +1)에 먼저 씁니다.",
        en: "Spend Wild Fragments to hit 2★ (+1 mana) rather than unlocking lots of 0★ champs.",
      },
    ],
  },
  {
    step: "2",
    title: {
      ko: "2성 캠페인 무료 희귀 유물 확보",
      en: "Clear 2★ campaigns for Rare relics",
    },
    badge: { ko: "유물 기반", en: "Core relics" },
    goal: {
      ko: "초반 챔피언 12명의 2성 이야기 모험을 깨고 확정 희귀 유물을 챙기세요.",
      en: "Beat the 2★ story campaigns to lock in guaranteed staple Rare relics.",
    },
    points: [
      {
        ko: "최우선은 가렌 2성 보상인 난폭한 말괄량이의 폭발력입니다.",
        en: "Start with Garen 2★ for The Loose Cannon's Payload.",
      },
      {
        ko: "이어서 징크스, 다리우스, 바이, 미스 포츈, 럭스, 진, 야스오 순으로 밀어 두세요.",
        en: "Follow with Jinx, Darius, Vi, Miss Fortune, Lux, Jhin, and Yasuo.",
      },
    ],
    link: { href: "#relics", label: { ko: "캠페인 유물 12종 보기", en: "View all 12 campaign relics" } },
  },
  {
    step: "3",
    title: {
      ko: "세계 모험 확장과 완전한 채비 획득",
      en: "World adventures and free Full Build",
    },
    badge: { ko: "중반 도약", en: "Mid-game" },
    goal: {
      ko: "0~4성 세계 모험 보상을 모으고 4성 아우렐리온 솔을 처음 클리어해 보세요.",
      en: "Fill 0–4★ adventure rewards and beat 4★ Aurelion Sol once.",
    },
    points: [
      {
        ko: "이중 지역 챔피언을 키우면 적은 인원으로 지역 조건을 두 칸씩 채웁니다.",
        en: "Dual-region champions clear two regional reward slots at once.",
      },
      {
        ko: "4성 별의 창조자(아우렐리온 솔)를 처음 깨면 퀘스트 보상으로 서사 유물 완전한 채비를 얻습니다.",
        en: "Beating The Star Forger (4★ ASol) awards the Epic relic Full Build.",
      },
    ],
    link: { href: "/adventures", label: { ko: "월드맵에서 보상 확인", en: "Check World Map rewards" } },
  },
  {
    step: "4",
    title: {
      ko: "영혼의 꽃 맵과 영광 상점 진입",
      en: "Spirit Blossom maps and Glory Store",
    },
    badge: { ko: "후반 준비", en: "Endgame prep" },
    goal: {
      ko: "지난 이벤트 맵에서 무료 재화를 챙기며 영광 화폐를 모으세요.",
      en: "Farm free materials in Spirit Blossom maps and build Glory.",
    },
    points: [
      {
        ko: "세계 지도 좌상단 전환 메뉴에서 영혼의 꽃 2~5성 맵을 돌면 파편, 별 수정, 경험치가 넉넉히 모입니다.",
        en: "Open past Spirit Blossom 2–5★ maps from the top-left switcher for shards, Star Crystals, and XP.",
      },
      {
        ko: "주간 악몽과 월간 도전으로 도전 XP를 채워 영광을 모으세요. 초반 월간 도전은 달의 마지막 주에 몰아 도는 편이 효율적입니다.",
        en: "Earn Glory via Weekly Nightmares and Monthlies; push Monthlies in the last week while your roster is small.",
      },
    ],
  },
] as const;

export const constellationCosts = [
  {
    stage: { ko: "잠금 해제 (0성)", en: "Unlock (0★)" },
    fragments: "30",
    extra: { ko: "-", en: "-" },
    effect: { ko: "기본 덱으로 플레이 시작", en: "Adds champion to your roster" },
  },
  {
    stage: { ko: "1성", en: "1★" },
    fragments: "10",
    extra: { ko: "-", en: "-" },
    effect: { ko: "고유 별 능력 해금", en: "Unlocks basic star power" },
  },
  {
    stage: { ko: "2성", en: "2★" },
    fragments: "20",
    extra: { ko: "-", en: "-" },
    effect: { ko: "시작 마나 +1, 핵심 별 능력", en: "+1 starting mana, core 2★ power" },
    highlight: true,
  },
  {
    stage: { ko: "3성", en: "3★" },
    fragments: "40",
    extra: { ko: "-", en: "-" },
    effect: { ko: "1성 능력 한 단계 강화", en: "Upgrades the 1★ power" },
  },
  {
    stage: { ko: "4성", en: "4★" },
    fragments: "60",
    extra: { ko: "지역 별 수정 10", en: "10 regional Star Crystals" },
    effect: { ko: "추가 별 능력", en: "Bonus star power" },
  },
  {
    stage: { ko: "5성", en: "5★" },
    fragments: "80",
    extra: { ko: "지역 별 수정 40", en: "40 regional Star Crystals" },
    effect: { ko: "시작 마나 +1 (마나순환)", en: "+1 starting mana (Manaflow)" },
    highlight: true,
  },
  {
    stage: { ko: "6성", en: "6★" },
    fragments: "100",
    extra: { ko: "지역 노바 수정 1", en: "1 regional Nova Crystal" },
    effect: { ko: "최종 별 능력 (노바 파편 100개로 제작)", en: "Capstone power (100 Nova Shards)" },
  },
] as const;

export const spiritBlossomConstellationNote: L = {
  ko: "예외: 영혼의 꽃 6명은 비용이 다르며(2성 파편 60 / 3성 파편 80 / 4성 별 수정 10 / 5성 별 수정 50 / 6성 노바 수정 1), 4성과 별도로 교체 가능한 룬 별 노드(별 수정 5개)가 있습니다.",
  en: "Note: Spirit Blossom champions use different costs (2★ 60 / 3★ 80 fragments, 4★ 10 / 5★ 50 Star Crystals, 6★ 1 Nova Crystal) and a separate swappable Rune Star node (5 Star Crystals).",
};

export const levelMilestones = [
  {
    level: "Lv. 8 / 13 / 19 / 25",
    desc: {
      ko: "유물 슬롯이 차례대로 열리고 희귀 등급으로 올라갑니다(1번 Lv. 8, 2번 Lv. 13/19, 3번 Lv. 25).",
      en: "Relic slots unlock and upgrade to Rare (Slot 1 Lv. 8, Slot 2 Lv. 13/19, Slot 3 Lv. 25).",
    },
  },
  {
    level: "Lv. 20",
    desc: {
      ko: "게임 시작 시 메인 챔피언을 확정으로 뽑습니다.",
      en: "Guaranteed champion draw at Game Start.",
    },
    highlight: true,
  },
  {
    level: "Lv. 30",
    desc: {
      ko: "희귀 유물 슬롯 3칸이 모두 열려 실전 세팅을 갖출 수 있습니다.",
      en: "All 3 Rare relic slots unlocked (baseline ready).",
    },
    highlight: true,
  },
] as const;

export const levelingTips = {
  title: { ko: "난이도와 레벨 작업 팁", en: "Difficulty & XP tips" },
  items: [
    {
      ko: "보유 성급보다 1.5성 정도 높은 모험까지가 적당합니다(3성 → 4.5성, 5성 → 6.5성).",
      en: "Aim up to +1.5★ above your star level (3★ → 4.5★, 5★ → 6.5★).",
    },
    {
      ko: "서사 슬롯 해금은 영혼의 대장간(별가루 100)을 끼고 3성 이상 모험이나 월간 도전 3성 층을 깨면 됩니다.",
      en: "Equip a Spirit Forge (100 Stardust) and clear any 3★+ run or 3★ Monthly floor for an Epic slot.",
    },
    {
      ko: "레벨 작업은 영혼의 꽃 2~3성 맵이나 거인 이벤트 4성 노틸러스가 효율적입니다.",
      en: "For XP without blessings, run Spirit Blossom 2–3★ maps or the 4★ Nautilus event map.",
    },
  ],
};

export const currencies = [
  {
    icon: icons.fragments.Wild_Fragment,
    name: { ko: "만능 파편", en: "Wild Fragments" },
    use: {
      ko: "원하는 챔피언을 2~3성까지 올릴 때 쓰는 공통 파편입니다.",
      en: "Substitutes for any champion’s fragments.",
    },
    source: { ko: "일일 퀘스트, 전설 레벨, 영광 상점, 금고", en: "Dailies, Legend Level, Glory Store, Vaults" },
  },
  {
    icon: icons.constellation.Star_Crystal,
    name: { ko: "별 수정", en: "Star Crystals" },
    use: {
      ko: "지역별 4성(10개)과 5성 시작 마나(40개)를 열 때 씁니다.",
      en: "Unlocks regional 4★ (10) and 5★ mana (40).",
    },
    source: { ko: "별 용기, 세계 모험, 영혼의 꽃 맵", en: "Star Vessels, adventures, Spirit Blossom" },
  },
  {
    icon: icons.constellation.Nova_Crystal,
    name: { ko: "노바 수정 / 파편", en: "Nova Crystal / Shards" },
    use: {
      ko: "파편 100개로 수정 1개를 만들어 6성 능력을 엽니다.",
      en: "100 shards craft 1 crystal for a 6★ power.",
    },
    source: { ko: "골드 별 용기, 노바 용기, 고난도 보상", en: "Gold Star / Nova Vessels, high-tier clears" },
  },
  {
    icon: icons.constellation.Gemstone,
    name: { ko: "보석", en: "Gemstones" },
    use: {
      ko: "별자리 보조 노드용 재화라 초반에는 후순위로 두면 됩니다.",
      en: "Optional bonus nodes; low priority early.",
    },
    source: { ko: "보석 용기, 골드 유물함 중복 보상", en: "Gemstone Vessels, maxed Gold Reliquaries" },
  },
  {
    icon: icons.shop.Stardust,
    name: { ko: "별가루", en: "Stardust" },
    use: {
      ko: "별가루 상점 전용 재화입니다. 매달 3,000개로 골드 유물함을 사세요.",
      en: "Emporium only; save 3,000 monthly for Gold Reliquary.",
    },
    source: { ko: "중복 유물/파편 변환, 모험 보상, 영광 상점", en: "Duplicates, adventures, Glory Store" },
  },
  {
    icon: icons.shop.Glory,
    name: { ko: "영광", en: "Glory" },
    use: {
      ko: "영광 상점 전용 화폐이며 월말이 지나도 사라지지 않고 쌓입니다.",
      en: "Glory Store currency; never resets monthly.",
    },
    source: { ko: "영광의 길 (주간 악몽, 월간 도전)", en: "Glory Road (Nightmares & Monthlies)" },
  },
] as const;

export interface RegionChampionPick {
  slug: string;
  note: L;
  relicIds: readonly string[];
}

export interface RegionGuideEntry {
  region: RegionCode;
  dualTip?: L;
  primary: RegionChampionPick;
  alts: readonly { slug: string; note: L }[];
}

export const regionGuideIntro = {
  lead: {
    ko: "6성과 유료 유물 없이 2~3성과 희귀 유물만으로 세계 모험을 안정적으로 깨는 챔피언입니다.",
    en: "Picks that clear world adventures reliably at 2–3★ on Rare (or free) relics alone.",
  },
  dualRegionTitle: {
    ko: "이중 지역 챔피언 팁",
    en: "Dual-region shortcut",
  },
  dualRegionText: {
    ko: "모르가나(타곤, 데마시아), 유미(밴들, 타곤), 벡스(밴들, 그림자 군도), 영혼의 꽃 6명은 두 지역 조건을 한 번에 채웁니다.",
    en: "Morgana (Targon/Demacia), Yuumi (Bandle/Targon), Vex (Bandle/SI), and all Spirit Blossom champs cover two regions at once.",
  },
};

export const regionGuides: readonly RegionGuideEntry[] = [
  {
    region: "PiltoverZaun",
    primary: {
      slug: "jinx",
      note: {
        ko: "키우기 가장 쉽고 난폭한 말괄량이의 폭발력만으로 필드를 정리합니다.",
        en: "Easiest starter carry; The Loose Cannon's Payload clears boards effortlessly.",
      },
      relicIds: ["R0036", "R0017", "R0007"],
    },
    alts: [
      { slug: "ekko", note: { ko: "예언과 복사 콤보", en: "Predict combo scaling" } },
      { slug: "viktor", note: { ko: "생성 카드 시너지가 좋고 전용 유물 효율이 높음", en: "Created-card scaling; huge later spike" } },
    ],
  },
  {
    region: "Noxus",
    primary: {
      slug: "leblanc",
      note: {
        ko: "2성부터 복제본이 계속 나와 타격 유물만 껴도 매우 강합니다.",
        en: "At 2★, repeated copies trigger strike relics nonstop.",
      },
      relicIds: ["R0040", "R0052", "R0007"],
    },
    alts: [
      { slug: "swain", note: { ko: "고난도까지 쓰기 좋은 비전투 피해형", en: "Top-tier spell-burn into nightmares" } },
    ],
  },
  {
    region: "Demacia",
    primary: {
      slug: "lux",
      note: {
        ko: "주문 마나 회복과 결집 반복으로 3성만 해도 5성 모험까지 무난합니다.",
        en: "Refunds spell mana and loops Rally reliably at 3★.",
      },
      relicIds: ["R0048", "R0013", "R0046"],
    },
    alts: [
      { slug: "lux-illuminated", note: { ko: "직관적인 공격형 선택지", en: "Straightforward aggro buffing" } },
      { slug: "morgana", note: { ko: "타곤과 데마시아 이중 지역", en: "Dual-region Targon/Demacia" } },
    ],
  },
  {
    region: "Ionia",
    primary: {
      slug: "yasuo",
      note: {
        ko: "기절과 자동 타격으로 적을 묶어 두어 방어가 탄탄합니다.",
        en: "Stuns and free strikes keep fights extremely safe.",
      },
      relicIds: ["R0031", "R0049", "R0007"],
    },
    alts: [
      { slug: "lillia", note: { ko: "수면 반복 소환과 수호자의 보주", en: "Sleep loops with Guardian's Orb" } },
      { slug: "ahri", note: { ko: "귀환 콤보와 빠른 넥서스 압박", en: "Quick recall tempo and nexus burn" } },
    ],
  },
  {
    region: "Targon",
    primary: {
      slug: "morgana",
      note: {
        ko: "저주로 적을 묶고 생명력 흡수로 체력을 회복해 안정감이 최고입니다.",
        en: "Curses stall enemies while lifesteal keeps your Nexus full.",
      },
      relicIds: ["R0020", "R0048", "R0013"],
    },
    alts: [
      { slug: "aurelion-sol", note: { ko: "영광 상점 파편 1순위 최강자", en: "Strongest champ; buy shards in Glory Store" } },
      { slug: "diana", note: { ko: "아우솔 해금 전 빠른 속공", en: "Quick Nightfall aggro before ASol" } },
    ],
  },
  {
    region: "Bilgewater",
    primary: {
      slug: "nami",
      note: {
        ko: "저비용 주문 연사로 아군을 키우고 넥서스 체력을 채웁니다.",
        en: "Spams cheap spells to buff your board and heal up.",
      },
      relicIds: ["R0020", "R0048"],
    },
    alts: [
      { slug: "illaoi", note: { ko: "촉수 스탯으로 단숨에 승리", en: "Huge Spawn stats for combat finishes" } },
      { slug: "miss-fortune", note: { ko: "초반 세계 모험을 빠르게 밀기 좋음", en: "Quick early skill-spam clears" } },
    ],
  },
  {
    region: "ShadowIsles",
    primary: {
      slug: "gwen",
      note: {
        ko: "신성 스택으로 공격력을 올리며 넥서스 체력까지 회복합니다.",
        en: "Hallowed scales damage while draining Nexus health back.",
      },
      relicIds: ["R0001", "R0017"],
    },
    alts: [
      { slug: "elise", note: { ko: "저비용 거미 속공 운영", en: "Rapid spider aggro on Rare relics" } },
      { slug: "kindred", note: { ko: "표식과 재소환 방어 운영", en: "Steady control with Mark loops" } },
    ],
  },
  {
    region: "Freljord",
    primary: {
      slug: "ashe",
      note: {
        ko: "매 라운드 강한 적을 동상으로 묶어 안정적으로 승리합니다.",
        en: "Frostbites the strongest enemy every round for safe wins.",
      },
      relicIds: ["R0020", "R0013", "R0025"],
    },
    alts: [
      { slug: "volibear", note: { ko: "대형 유닛 스노우볼", en: "Big Titanic unit snowballing" } },
      { slug: "anivia", note: { ko: "수호 천사와 화학공학 복제기 조합", en: "Board clear with Guardian Angel" } },
    ],
  },
  {
    region: "Shurima",
    primary: {
      slug: "nidalee",
      note: {
        ko: "수풀 변신으로 1~2턴부터 큰 유닛을 꺼내며 압도합니다.",
        en: "Cheats huge tempo on turn 1–2 with Rare/Common relics.",
      },
      relicIds: ["R0031", "R0001", "R0015"],
    },
    alts: [
      { slug: "kaisa", note: { ko: "진화 키워드 운영, 완전한 채비 추천", en: "Evolve synergy; loves free Full Build" } },
      { slug: "taliyah", note: { ko: "3성 압도 효과로 명소 강화", en: "Overwhelm pressure at 3★" } },
    ],
  },
  {
    region: "BandleCity",
    primary: {
      slug: "yuumi",
      note: {
        ko: "밀착으로 생존력이 좋고 타곤 조건도 함께 채웁니다.",
        en: "Dual-region Bandle/Targon; pairs great with Full Build.",
      },
      relicIds: ["R0089", "R0050"],
    },
    alts: [
      { slug: "norra", note: { ko: "차원문 소환으로 초반 필드를 쉽게 채움", en: "Portal swarm for early adventures" } },
      { slug: "vex", note: { ko: "밴들과 그림자 군도 이중 지역, 4성 후 급상승", en: "Dual-region Bandle/SI; spikes at 4★" } },
    ],
  },
  {
    region: "Runeterra",
    primary: {
      slug: "jhin",
      note: {
        ko: "주문과 스킬로 적을 기절시키고 무료 역조 포대와 시너지가 좋습니다.",
        en: "Chains skills and pairs directly with free Riptide Battery.",
      },
      relicIds: ["R0034", "R0017", "R0013"],
    },
    alts: [
      { slug: "elder-dragon", note: { ko: "고비용 대형 유닛 후반 캐리", en: "High-cost Dragon late-game carry" } },
    ],
  },
  {
    region: "SpiritBlossom",
    dualTip: {
      ko: "영혼의 꽃 6명은 모두 아이오니아, 그림자 군도, 밴들 시티, 룬테라 중 한 지역을 함께 갖습니다.",
      en: "Every Spirit Blossom champion doubles as a second region.",
    },
    primary: {
      slug: "spirit-blossom-kindred",
      note: {
        ko: "희귀 유물 3칸만으로 영혼의 꽃 맵과 상위 악몽까지 도전할 수 있습니다.",
        en: "Top F2P Spirit Blossom carry on Rare relics alone.",
      },
      relicIds: ["R0020", "R0090", "R0049"],
    },
    alts: [
      { slug: "spirit-blossom-ahri", note: { ko: "이벤트 보상으로 파편을 모으기 쉬움", en: "Easy to shard via event clears" } },
      { slug: "spirit-blossom-teemo", note: { ko: "함정으로 싸우며 밴들 시티 조건도 함께 채움", en: "Puffcap scaling + Bandle City slot" } },
    ],
  },
];

export const shopGuides = {
  emporium: {
    title: { ko: "별가루 상점", en: "The Emporium (Stardust)" },
    summary: {
      ko: "중복 유물과 파편으로 모은 별가루를 쓰는 상점입니다. 여기서 나오는 서사 유물은 영광 상점 목록과 겹치지 않습니다.",
      en: "Spends Stardust from duplicates. Its Epic relic pool is separate from the Glory Store.",
    },
    rows: [
      {
        tier: "must" as const,
        tierLabel: { ko: "1순위", en: "Priority 1" },
        item: { ko: "골드 유물함", en: "Gold Reliquary" },
        cost: { ko: "3,000 / 월 1회", en: "3,000 / monthly" },
        desc: {
          ko: "중복 보호 상시 서사 유물 1개와 영혼의 대장간 1개를 확정으로 얻습니다.",
          en: "1 duplicate-protected standard Epic + 1 Spirit Forge",
        },
      },
      {
        tier: "good" as const,
        tierLabel: { ko: "2순위", en: "Priority 2" },
        item: { ko: "영혼의 대장간", en: "Spirit Forge" },
        cost: { ko: "100", en: "100" },
        desc: {
          ko: "희귀 슬롯을 서사 슬롯으로 승급할 때 씁니다(별가루 3,000은 남겨 두세요).",
          en: "Upgrades a Rare slot to Epic after keeping 3,000 banked",
        },
      },
      {
        tier: "situational" as const,
        tierLabel: { ko: "3순위", en: "Priority 3" },
        item: { ko: "미보유 핵심 희귀 유물", en: "Key missing Rares" },
        cost: { ko: "500", en: "500" },
        desc: {
          ko: "화학공학 복제기, 수호 천사, 돌풍이 떴을 때만 사세요.",
          en: "Buy staples only: Chemtech Duplicator, Guardian Angel, Galeforce",
        },
      },
      {
        tier: "skip" as const,
        tierLabel: { ko: "비추천", en: "Skip" },
        item: { ko: "보석 용기, 코인 유물함", en: "Gemstone Vessels / Coin boxes" },
        cost: { ko: "1,500 / 15,000", en: "1,500 / 15,000" },
        desc: {
          ko: "초반 효율이 낮아 상시 서사 유물을 다 모은 뒤 고려하세요.",
          en: "Poor value until you own all standard Epic relics",
        },
      },
    ],
  },
  glory: {
    title: { ko: "영광 상점", en: "Glory Store" },
    summary: {
      ko: "도전 XP로 영광을 얻어 전용 서사 유물과 원하는 지역의 용기를 교환합니다. 상시 튜토리얼 퀘스트로 첫 전용 유물 1개 분량을 줍니다.",
      en: "Spend Glory earned from Challenge XP on weekly Signature relics and region-picked vessels. Tutorial quests cover your first Signature relic.",
    },
    ruleTitle: {
      ko: "비상금 규칙: 영광 600개는 항상 남기기",
      en: "Golden rule: keep 600 Glory banked",
    },
    ruleBody: {
      ko: "전용 서사 유물은 출시 6개월 뒤 매주 1종씩 무작위로 바뀝니다. 필수 유물이 떴을 때 놓치지 않게 600개 이상 유지하세요.",
      en: "Signature relics join the pool 6 months after release and rotate weekly. Keep 600 Glory ready for must-buys.",
    },
    relicPriority: [
      {
        label: { ko: "필수 0순위", en: "Must-buy" },
        tone: "must" as const,
        relicIds: ["R0082", "R0125", "R0104", "R0123"] as const,
        note: {
          ko: "보이면 다른 지출을 미루고 바로 구매하세요.",
          en: "Highest versatility across the roster—buy on sight.",
        },
      },
      {
        label: { ko: "범용 추천", en: "Strong picks" },
        tone: "good" as const,
        relicIds: ["R0098", "R0103", "R0108", "R0100", "R0121"] as const,
        note: {
          ko: "여러 챔피언이 핵심 유물로 함께 씁니다.",
          en: "Core upgrades shared by multiple champions.",
        },
      },
    ],
    cautionScissors: {
      ko: "주의: 유령 가위는 별가루 상점 골드 유물함에서도 나오니 급하지 않으면 영광을 아끼세요.",
      en: "Note: Spectral Scissors also drops from Emporium Gold Reliquaries—save your Glory if you can wait.",
    },
    stockRows: [
      {
        tier: "must" as const,
        tierLabel: { ko: "1순위", en: "Priority 1" },
        item: { ko: "아우렐리온 솔 파편 10개", en: "10 Aurelion Sol Fragments" },
        cost: { ko: "20 / 월 5회", en: "20 / 5 per mo" },
        desc: {
          ko: "3~4성만 완성해도 고난도 모험이 쉬워집니다.",
          en: "3–4★ eases endgame; disappears once maxed.",
        },
      },
      {
        tier: "good" as const,
        tierLabel: { ko: "2순위", en: "Priority 2" },
        item: { ko: "플래티넘 금고", en: "Platinum Vault" },
        cost: { ko: "20 / 월 5회", en: "20 / 5 per mo" },
        desc: {
          ko: "중복 보호 파편 40~50개와 30% 확률로 희귀 유물을 얻습니다.",
          en: "40–50 protected fragments + 30% Rare relic chance.",
        },
      },
      {
        tier: "good" as const,
        tierLabel: { ko: "3순위", en: "Priority 3" },
        item: { ko: "실버 / 골드 별 용기 (지역 선택)", en: "Silver / Gold Star Vessel" },
        cost: { ko: "30(월 6) / 200(월 1)", en: "30(6/mo) / 200(1/mo)" },
        desc: {
          ko: "부족한 지역의 별 수정이나 노바 파편만 골라 살 수 있습니다.",
          en: "Pick your exact region for Star Crystals or Nova Shards.",
        },
      },
      {
        tier: "skip" as const,
        tierLabel: { ko: "비추천", en: "Avoid" },
        item: { ko: "영혼의 꽃 상자", en: "Spirit Blossom Chest" },
        cost: { ko: "30 / 월 5회", en: "30 / 5 per mo" },
        desc: {
          ko: "이벤트 맵 보상이 넉넉해 영광 효율이 낮습니다.",
          en: "Low value; event maps already grant plenty of shards.",
        },
      },
    ],
    resetNote: {
      ko: "영광의 길 만렙(15레벨, 누적 XP 1,690) 뒤에는 초과 XP가 이월되지 않으므로 주간 악몽은 다음 달 초기화 뒤에 깨세요.",
      en: "Challenge XP does not roll over past level 15 (1,690 XP). Save refreshed Nightmares for after the monthly reset.",
    },
  },
  spending: {
    title: { ko: "과금 참고 (선택 사항)", en: "Optional spending notes" },
    body: {
      ko: "무과금으로도 모든 콘텐츠를 깰 수 있습니다. 소과금을 고민한다면 프리미엄 배틀패스와 일일 로그인 보상(475 RP) 효율이 가장 높고 다음으로 스타터나 경험 세트가 무난합니다.",
      en: "Everything is clearable F2P. If spending lightly, the Premium Battle Pass and daily login reward (475 RP) offer the best value, followed by starter/XP bundles.",
    },
  },
};

export const campaignRelics = [
  { slug: "garen", relicId: "R0036", priority: "must" as const, note: { ko: "징크스 핵심 1순위", en: "Best-in-slot for Jinx" } },
  { slug: "jinx", relicId: "R0040", priority: "must" as const, note: { ko: "르블랑, 아리 등 타격형 필수", en: "Strike staple for LeBlanc, Ahri" } },
  { slug: "darius", relicId: "R0001", priority: "must" as const, note: { ko: "그웬, 니달리 등 레벨 업 결집 폭딜", en: "Level-up Rally finisher for Gwen, Nidalee" } },
  { slug: "vi", relicId: "R0020", priority: "must" as const, note: { ko: "모르가나, 나미, 애쉬 범용 1티어", en: "Spell loop staple for Morgana, Nami, Ashe" } },
  { slug: "miss-fortune", relicId: "R0031", priority: "must" as const, note: { ko: "야스오, 니달리 등 광역 기절", en: "Board-wide Stun for Yasuo, Nidalee" } },
  { slug: "lux", relicId: "R0017", priority: "must" as const, note: { ko: "징크스, 그웬, 진 스킬 피해 증폭", en: "+1 damage for Jinx, Gwen, Jhin skills" } },
  { slug: "jhin", relicId: "R0013", priority: "must" as const, note: { ko: "매 라운드 주문 마나 회복", en: "Spell mana refill every round" } },
  { slug: "yasuo", relicId: "R0034", priority: "must" as const, note: { ko: "진, 스웨인 등 약탈 폭격", en: "Plunder barrage for Jhin, Swain" } },
  { slug: "lee-sin", relicId: "R0012", priority: "good" as const, note: { ko: "스웨인 등 비용 감소 약탈 조합", en: "Cost reduction with Plunder" } },
  { slug: "bard", relicId: "R0037", priority: "good" as const, note: { ko: "나미, 장로 드래곤 등 스탯 2배", en: "Doubles stats for Nami and buff carries" } },
  { slug: "illaoi", relicId: "R0014", priority: "good" as const, note: { ko: "초반 드로우 보조용", en: "Steady early card draw" } },
  {
    slug: "annie",
    relicId: null,
    fallbackName: { ko: "녹색숲 그늘잎", en: "Greenglade Shadeleaf" },
    fallbackEffect: { ko: "지원: 내가 지원하는 아군에게 포착 불가를 부여합니다.", en: "Support: Grant my supported ally Elusive." },
    priority: "good" as const,
    note: { ko: "지원 시 아군 포착 불가 부여", en: "Grants supported ally Elusive" },
  },
] as const;

export const rareRelicIds = [
  "R0048",
  "R0007",
  "R0045",
  "R0050",
  "R0049",
  "R0038",
  "R0052",
  "R0090",
  "R0025",
] as const;

export const epicRelicIds = [
  "R0089",
  "R0061",
  "R0080",
  "R0058",
  "R0060",
  "R0113",
  "R0114",
  "R0109",
  "R0065",
  "R0079",
  "R0066",
] as const;

export const commonMistakes = [
  {
    wrong: { ko: "만능 파편으로 여러 챔피언 0~1성 해금", en: "Unlocking many 0–1★ champs with Wild Fragments" },
    right: { ko: "한 명씩 2성 또는 3성까지 먼저 완성", en: "Reach 2★ or 3★ on one carry first" },
  },
  {
    wrong: { ko: "별가루로 보석 용기부터 구매", en: "Buying Gemstone Vessels with Stardust early" },
    right: { ko: "매달 별가루 3,000개로 골드 유물함 우선 구매", en: "Save 3,000 Stardust monthly for Gold Reliquary" },
  },
  {
    wrong: { ko: "영광을 모일 때마다 상자에 전부 소진", en: "Spending Glory down to 0 every week" },
    right: { ko: "전용 유물 대비 영광 600개는 항상 비축", en: "Keep 600 Glory banked for Signature relics" },
  },
  {
    wrong: { ko: "초반 월간 저층에 주력 챔피언 소모", en: "Using top carries on low Monthly floors early" },
    right: { ko: "월말 마지막 주에 공략을 보며 필요한 층에만 배치", en: "Plan around the 3-use cap in late month" },
  },
] as const;

export const practicalTips = [
  {
    title: { ko: "덱은 가볍게 유지 (피들스틱 예외)", en: "Keep decks lean (except Fiddlesticks)" },
    body: {
      ko: "치료소에서 약한 기본 카드를 지우면 핵심 카드를 뽑기 쉬워집니다. 6.5성 피들스틱만 덱이 갈리므로 두껍게 가져가세요.",
      en: "Cut weak starters at healers to draw your carry more often. Only draft thick into 6.5★ Fiddlesticks.",
    },
  },
  {
    title: { ko: "지원 챔피언은 시너지 위주로 선택", en: "Pick matching support champions" },
    body: {
      ko: "보상 풀이 현재 덱을 따라가므로 지역이나 컨셉이 맞는 챔피언을 고르는 편이 안정적입니다.",
      en: "Rewards lean on your deck’s synergy, so avoid mismatched support champions that dilute offers.",
    },
  },
  {
    title: { ko: "전설 능력도 상황에 맞춰 고르기", en: "Match powers to your curve" },
    body: {
      ko: "복제와 완벽한 마나순환은 대부분 1순위입니다. 다만 저비용 덱이거나 전장이 금방 차는 챔피언이라면 다른 능력을 먼저 고르세요.",
      en: "Duplicate and Perfected Manaflow lead most lists, though low-cost or wide boards may skip them.",
    },
  },
  {
    title: { ko: "첫 전투 포기 페널티와 체력 70%", en: "First-node reset & 70% HP rule" },
    body: {
      ko: "첫 전투를 이기지 않고 포기하면 다음 모험의 시작 능력이 제한됩니다. 전투 후 체력이 70% 아래로 떨어졌다면 회복 노드를 들르세요.",
      en: "Win node 1 before retiring to avoid weaker opening powers. Heal up whenever you drop below 70% HP.",
    },
  },
] as const;

export const glossaryChampionSlugs = [
  "aurelion-sol",
  "lux-illuminated",
  "spirit-blossom-kindred",
] as const;

export const glossaryGroups = [
  {
    id: "currencies" as const,
    title: { ko: "재화와 상점", en: "Currencies & shops" },
    entries: [
      { term: { ko: "만파", en: "WF" }, desc: { ko: "만능 파편 (공통 별자리 파편)", en: "Wild Fragments" } },
      { term: { ko: "별수정", en: "SC" }, desc: { ko: "4~5성 해금용 지역 별 수정", en: "Star Crystals (4–5★)" } },
      { term: { ko: "노바", en: "Nova" }, desc: { ko: "6성 해금용 지역 노바 수정", en: "Nova Crystals (6★)" } },
      { term: { ko: "골물함", en: "GR" }, desc: { ko: "별가루 상점 골드 유물함 (3,000, 서사 확정)", en: "Gold Reliquary (3,000 Stardust)" } },
      { term: { ko: "전유", en: "Sig Relic" }, desc: { ko: "전용 서사 유물 (영광 600 주간 로테이션)", en: "Signature Epic (600 Glory weekly)" } },
      { term: { ko: "플상", en: "Plat Vault" }, desc: { ko: "플래티넘 금고 (파편 40~50개)", en: "Platinum Vault (40–50 fragments)" } },
      { term: { ko: "상우축", en: "GCB" }, desc: { ko: "상급 우주의 축복 (경험치 증가)", en: "Greater Cosmic Blessing (XP boost)" } },
    ],
  },
  {
    id: "champions" as const,
    title: { ko: "챔피언과 모험", en: "Champions & modes" },
    entries: [
      { term: { ko: "아솔 / 아우솔", en: "ASol" }, desc: { ko: "아우렐리온 솔 (영광 상점 파편 1순위)", en: "Aurelion Sol (top Glory Store shard pick)" } },
      { term: { ko: "광럭", en: "Lux: I" }, desc: { ko: "럭스: 광명 (기본 럭스와 별개 챔피언)", en: "Lux: Illuminated (separate from base Lux)" } },
      { term: { ko: "영킨드", en: "SB Kindred" }, desc: { ko: "영혼의 꽃 킨드레드 (무과금 추천)", en: "Spirit Blossom Kindred (top F2P SB carry)" } },
      { term: { ko: "영꽃", en: "SB" }, desc: { ko: "영혼의 꽃 지역과 이벤트 모험", en: "Spirit Blossom region & event maps" } },
      { term: { ko: "렙작", en: "XP Farming" }, desc: { ko: "30레벨까지 경험치를 빠르게 올리는 작업", en: "Repeating high-XP maps to Lv. 20–30" } },
      { term: { ko: "리트", en: "Reset" }, desc: { ko: "실패하거나 시작 능력이 안 좋을 때 다시 시작하기", en: "Restarting for better powers or draws" } },
    ],
  },
  {
    id: "relics" as const,
    title: { ko: "유물 줄임말", en: "Relic nicknames" },
    entries: [
      { term: { ko: "별벼림", en: "SFG" }, desc: { ko: "별벼림 건틀릿", en: "Starforged Gauntlets" } },
      { term: { ko: "수별별", en: "Oath+SG" }, desc: { ko: "수호자의 서약, 별 보석 조합", en: "Oath of the Guardians + Star Gem" } },
      { term: { ko: "말괄", en: "LCP" }, desc: { ko: "난폭한 말괄량이의 폭발력 (가렌 2성)", en: "The Loose Cannon's Payload (Garen 2★)" } },
      { term: { ko: "대장군", en: "GGC" }, desc: { ko: "대장군의 대책 (바이 2성)", en: "The Grand General's Counterplan (Vi 2★)" } },
      { term: { ko: "복제기", en: "Chemtech" }, desc: { ko: "화학공학 복제기", en: "Chemtech Duplicator" } },
      { term: { ko: "추검", en: "SB" }, desc: { ko: "추적자의 검 (징크스 2성)", en: "Stalker's Blade (Jinx 2★)" } },
      { term: { ko: "폭검", en: "TB" }, desc: { ko: "폭풍의 검 (미스 포츈 2성)", en: "Tempest Blade (Miss Fortune 2★)" } },
      { term: { ko: "크가", en: "CI" }, desc: { ko: "크라운가드 유산 (다리우스 2성)", en: "Crownguard Inheritance (Darius 2★)" } },
      { term: { ko: "채비", en: "Full Build" }, desc: { ko: "완전한 채비 (아우렐리온 솔 4성 보상)", en: "Full Build (Aurelion Sol 4★ quest)" } },
      { term: { ko: "수천", en: "GA" }, desc: { ko: "수호 천사", en: "Guardian Angel" } },
      { term: { ko: "공껍", en: "VC" }, desc: { ko: "공허 태생 껍질", en: "Voidborne Carapace" } },
      { term: { ko: "내야", en: "TBW" }, desc: { ko: "내면의 야수", en: "The Beast Within" } },
    ],
  },
] as const;
