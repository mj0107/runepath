import { edition } from "../edition";
import wiki from "@/content/sources/wiki/lissandra.json";
import relicGuide from "@/content/sources/runeterra-relics/lissandra.json";

export default edition(
  {
    revision: { version: "1.0.0", patch: "7.12", reviewedAt: "2026-12-17" },
    overview: {
      headline: "초읽기가 짧은 명소부터 깨우세요",
      intro:
        "명소를 깐 뒤 주문과 스킬로 진행시켜 거대 유닛을 연달아 소환하세요.",
      win: "레벨 업 조건 / 비용이 8 이상인 아군을 둘 이상 소환해야 합니다. 레벨 업하면 손에 주시자 1장을 생성합니다.",
    },
    tactics: [
      [
        "첫 손패",
        "초반 후보는 노예의 징조 / 노예 방벽 / 갈라지는 얼음입니다. 선공이면 먼저 낼 유닛을, 후공이면 첫 공격을 막을 수단을 남기세요.",
      ],
      [
        "모험 중 선택",
        "명소가 방어할 자리를 모두 차지하지 않도록 한 번에 하나씩 완성하세요.",
      ],
    ],
    growth: [
      [
        "첫 목표 / 2성 서리가 몰려온다",
        "시작 마나가 늘면 노예의 징조 등 초반 카드를 더 일찍 쓸 수 있습니다.",
      ],
      [
        "3성 / 냉기의 지배 II",
        "강화되는 효과 / 주문 또는 스킬을 사용하면 가장 낮은 초읽기 명소를 2라운드만큼 진행시킵니다.거대 유닛을 소환하면 해당 유닛에게 무작위 키워드를 부여합니다.",
      ],
    ],
    builds: [
      {
        title: "얼음 무덤 / 수호자의 서약",
        condition: "6성 / 유물 슬롯 3개",
        slots: ["R0109", "R0064", "R0092"],
        tip: "공격할 때 가위 오른쪽에 깨어난 대형 유닛을 두세요.",
      },
      {
        title: "드레드웨이 추격포 / 드레드웨이 추격포",
        condition: "3성 / 유물 슬롯 3개",
        slots: ["R0021", "R0021", "R0007"],
        tip: "추격포로 만든 주문은 명소가 나온 뒤 한 장씩 쓰세요.",
      },
    ],
    acquisition:
      "조합은 RuneterraRelics에서 골랐습니다. 운영과 육성 순서는 룬길잡이의 편집 판단입니다.",
  },
  {
    wiki,
    relicGuide,
    cardSet: {
      title: "Data Dragon 카드",
      url: "https://dd.b.pvp.net/7_12_0/set4/ko_kr/data/set4-ko_kr.json",
    },
  },
);
