import { edition } from "../edition";
import wiki from "@/content/sources/wiki/shen.json";
import relicGuide from "@/content/sources/runeterra-relics/shen.json";
import regional from "@/content/sources/dcinside/680509.json";

export default edition(
  {
    revision: { version: "1.0.0", patch: "7.12", reviewedAt: "2026-12-17" },
    overview: {
      headline: "보호막을 공격 순서에 맞추세요",
      intro: "쉔 오른쪽에 타격할 아군을 배치하고 보호막이 유지된 상태에서 교전하세요.",
      win: "쉔이 소환된 상태에서 아군이 보호막을 5번 얻으면 레벨 업합니다. 이후 아군이 보호막을 얻을 때마다 이 라운드에 +3|+0을 추가로 받아 공격 화력이 크게 올라갑니다.",
    },
    tactics: [
      [
        "첫 손패",
        "킨코우 제자와 기 수호자를 우선 남기면 초반부터 보호막을 연쇄적으로 띄우며 카드도 뽑을 수 있습니다. 대련하는 제자는 아군 전개에 맞춰 초반 방어나 공격력을 보태기 좋습니다.",
      ],
      [
        "운영 주의점",
        "상대가 낮은 피해 주문이나 스킬로 보호막을 먼저 벗길 수 있습니다. 교전 전에 추가 보호막 주문을 하나 남겨 대응하세요.",
      ],
    ],
    growth: [
      [
        "2성 경계하는 눈",
        "시작 마나가 1 늘어나고 게임 시작 시와 다른 주문을 쓸 때마다 손에 정신적 지원이 없으면 1장을 얻습니다. 방어와 공격 양쪽에서 보호막을 끊기지 않게 공급할 수 있습니다.",
      ],
      [
        "3성 킨코우의 가르침 II",
        "1성의 보호막 획득 시 +1|+0에 더해 지원받는 아군을 영구 강화하는 효과가 추가됩니다. 보호막이 없으면 +0|+2이지만 보호막을 지닌 상태로 지원받으면 +2|+2를 얻어 쉔의 지원 효율이 크게 높아집니다.",
      ],
    ],
    builds: [
      {
        title: "킨코우 전통 / 별벼림 건틀릿",
        condition: "유물 슬롯 3개",
        slots: ["R0186", "R0082", "R0026"],
        tip: "빛나는 구와 별벼림 건틀릿으로 시작 마나를 늘려 지원받을 아군과 쉔을 빠르게 전개하세요. 킨코우 전통 덕분에 아군이 보호막을 얻을 때마다 무작위 키워드와 마나 1 회복이 함께 따라옵니다.",
      },
      {
        title: "내면의 야수 / 속임수 덱",
        condition: "유물 슬롯 3개",
        slots: ["R0080", "R0116", "R0114"],
        tip: "칠흑의 방패의 주문 방어막으로 핵심 아군을 처치하려는 적 주문을 막아 내세요. 3성 능력과 속임수 덱으로 키운 아군의 공격력을 내면의 야수의 압도로 적 넥서스에 밀어 넣기 좋습니다.",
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
