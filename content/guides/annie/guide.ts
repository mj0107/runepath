import { edition } from "../edition";
import wiki from "@/content/sources/wiki/annie.json";
import relicGuide from "@/content/sources/runeterra-relics/annie.json";
import regional from "@/content/sources/dcinside/680508.json";

export default edition(
  {
    revision: { version: "1.0.0", patch: "7.12", reviewedAt: "2026-12-17" },
    overview: {
      headline: "스킬이 먼저 적을 쓰러뜨리게 하세요",
      intro:
        "애니를 앞에 두고 공격 스킬의 피해와 방어 유닛의 체력을 비교하세요.",
      win: "레벨 업 조건 / 소환된 상태에서 신속 또는 집중 주문이나 스킬을 6번 사용해야 합니다.  레벨 업하면 손에 티버 1장을 생성합니다.",
    },
    tactics: [
      [
        "첫 손패",
        "초반 후보는 군단 파괴 공작원 / 집거미 / 뜨거운 붕괴입니다. 선공이면 먼저 낼 유닛을, 후공이면 첫 공격을 막을 수단을 남기세요.",
      ],
      [
        "모험 중 선택",
        "스킬로 쓰러지지 않는 상대에게는 추가 피해 주문을 남기세요.",
      ],
    ],
    growth: [
      [
        "첫 목표 / 2성 재미있는 장난",
        "시작 마나가 늘면 군단 파괴 공작원 등 초반 카드를 더 일찍 쓸 수 있습니다.",
      ],
      [
        "3성 / 방화광 II",
        "강화되는 효과 / 내 주문과 스킬이 추가로 피해를 2 입힙니다.",
      ],
    ],
    builds: [
      {
        title: "운명의 덱 / 이글거리는 광휘",
        condition: "6성 / 유물 슬롯 3개",
        slots: ["R0134", "R0123", "R0144"],
        tip: "전열을 넓히고 공격 스킬을 가진 아군을 함께 보내세요.",
      },
      {
        title: "메아리치는 영혼 / 쌍둥이 용사냥개",
        condition: "유물 슬롯 3개",
        slots: ["R0061", "R0120", "R0050"],
        tip: "공격 기회를 늘려 애니의 스킬을 한 번 더 발동하세요.",
      },
    ],
    acquisition:
      "조합은 RuneterraRelics에서 골랐습니다. 운영과 육성 순서는 룬길잡이의 편집 판단입니다.",
  },
  {
    wiki,
    relicGuide,
    regional,
    cardSet: {
      title: "Data Dragon 카드",
      url: "https://dd.b.pvp.net/7_12_0/set6/ko_kr/data/set6-ko_kr.json",
    },
  },
);
