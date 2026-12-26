import { resourceIcons as icons } from "@/app/resource-icons";

const items = {
  crystalVessel: [
    icons.vessels.Nova_Crystal_Vessel,
    "노바 수정 용기",
    "Nova Crystal Vessel",
    "타곤 노바 수정을 얻습니다.",
    "Contains a Targon Nova Crystal.",
  ],
  glory: [
    icons.shop.Glory,
    "영광",
    "Glory",
    "영광 상점에서 보상과 교환하세요.",
    "Spend Glory in the Glory Store.",
  ],
  wild: [
    icons.fragments.Wild_Fragment,
    "만능 파편",
    "Wild Fragments",
    "챔피언 파편 대신 사용할 수 있습니다.",
    "Use these in place of Champion Fragments.",
  ],
  crystal: [
    icons.constellation.Nova_Crystal,
    "노바 수정",
    "Nova Crystal",
    "해당 지역 챔피언의 6성 능력을 잠금 해제할 때 씁니다.",
    "Unlock a 6-star power for a champion from this region.",
  ],
  shard: [
    icons.constellation.Nova_Shard,
    "노바 파편",
    "Nova Shards",
    "같은 지역의 파편 100개로 노바 수정 1개를 만듭니다.",
    "Combine 100 shards from the same region into a Nova Crystal.",
  ],
  star: [
    icons.vessels.Gold_Star_Vessel,
    "골드 별 용기",
    "Gold Star Vessel",
    "해당 지역의 별자리 강화 재료를 얻습니다.",
    "Contains constellation resources for this region.",
  ],
  reliquary: [
    icons.reliquaries.Gold_Reliquary,
    "골드 유물함",
    "Gold Reliquary",
    "서사급 유물을 얻을 수 있습니다.",
    "Can grant an Epic relic.",
  ],
  vessel: [
    icons.vessels.Major_Gemstone_Vessel,
    "대형 보석 용기",
    "Major Gemstone Vessel",
    "해당 지역의 보석을 얻습니다.",
    "Contains Gemstones for this region.",
  ],
  gem: [
    icons.constellation.Gemstone,
    "보석",
    "Gemstones",
    "해당 지역 챔피언의 별자리에서 보너스를 잠금 해제할 때 씁니다.",
    "Unlock constellation bonuses for champions from this region.",
  ],
  title: [
    null,
    "칭호 Ascended",
    "Ascended title",
    "프로필에 장착할 수 있는 칭호입니다.",
    "Equip this title on your profile.",
  ],
} as const;

const regions = [
  "슈리마",
  "그림자 군도",
  "빌지워터",
  "룬테라",
  "필트오버 & 자운",
  "녹서스",
  "아이오니아",
  "프렐요드",
  "데마시아",
  "밴들 시티",
];

function reward(key: keyof typeof items, amount: number, region?: string) {
  const [icon, ko, en, koTip, enTip] = items[key];
  return { icon, ko, en, koTip, enTip, amount, region };
}

export const zoeRewards = [
  reward("crystalVessel", 1, "타곤"),
  reward("glory", 500),
  reward("wild", 500),
  ...["영혼의 꽃", ...regions].map((region) => reward("crystal", 1, region)),
  reward("shard", 50, "영혼의 꽃"),
  ...["타곤", ...regions].flatMap((region) => [
    reward("star", 1, region),
    reward("shard", 50, region),
  ]),
  reward("reliquary", 1),
  ...[...regions, "타곤"].map((region) => reward("vessel", 1, region)),
  ...[...regions, "타곤"].map((region) => reward("gem", 100, region)),
  reward("title", 1),
  reward("glory", 50),
];
