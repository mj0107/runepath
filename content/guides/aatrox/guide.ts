import { edition } from "../edition";
import wiki from "@/content/sources/wiki/aatrox.json";
import relicGuide from "@/content/sources/runeterra-relics/aatrox.json";
import regional from "@/content/sources/dcinside/680514.json";

export default edition(
  {
    revision: { version: "1.0.0", patch: "7.12", reviewedAt: "2026-12-17" },
    overview: {
      headline: "장비를 든 아군부터 타격하세요",
      intro:
        "저렴한 추종자에게 다르킨 장비를 주고 타격할 때마다 손패 비용을 줄이세요.",
      win: "레벨 업 조건 / 세계의 종결자 카드를사용해야 합니다.",
    },
    tactics: [
      [
        "첫 손패",
        "초반 후보는 버림받은 바카이 / 굳건한 엘킨 / 격렬한 불협화음입니다. 선공이면 먼저 낼 유닛을, 후공이면 첫 공격을 막을 수단을 남기세요.",
      ],
      [
        "모험 중 선택",
        "장비만 남은 첫 손패는 피하고 장착할 유닛을 함께 고르세요.",
      ],
    ],
    growth: [
      [
        "첫 목표 / 2성 타락한 무기",
        "시작 마나가 늘면 버림받은 바카이 등 초반 카드를 더 일찍 쓸 수 있습니다.",
      ],
      [
        "3성 / 지옥 사슬 II",
        "강화되는 효과 / 장착한 아군이 타격하면 손에 든 무작위 카드 1장의 비용을 2 감소시킵니다.",
      ],
    ],
    builds: [
      {
        title: "숨겨진 고서 / 기동대의 명령",
        condition: "유물 슬롯 3개",
        slots: ["R0113", "R0164", "R0080"],
        tip: "압도로 방어선을 넘기고 정찰 공격으로 타격 횟수를 늘리세요.",
      },
      {
        title: "대장군의 대책 / 감시자의 판금",
        condition: "유물 슬롯 3개",
        slots: ["R0020", "R0159", "R0019"],
        tip: "챔피언 주문으로 반복 교전해 피해를 견딘 아트록스를 키우세요.",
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
      url: "https://dd.b.pvp.net/7_12_0/set6cde/ko_kr/data/set6cde-ko_kr.json",
    },
  },
);
