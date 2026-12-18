import { edition } from "../edition";
import wiki from "@/content/sources/wiki/varus.json";
import relicGuide from "@/content/sources/runeterra-relics/varus.json";
import regional from "@/content/sources/dcinside/680514.json";

export default edition(
  {
    revision: { version: "1.0.0", patch: "7.12", reviewedAt: "2026-12-17" },
    overview: {
      headline: "강화 주문 한 장으로 두 명을 키우세요",
      intro:
        "바루스를 최강으로 유지하고 옆 아군에게 강화 주문을 걸어 활을 키우세요.",
      win: "레벨 업 조건 / 아군 일곱 이상을 대상으로 지정해야 합니다.",
    },
    tactics: [
      [
        "첫 손패",
        "초반 후보는 베푸는 자 / 루나리 광신도 / 중대한 선택입니다. 선공이면 먼저 낼 유닛을, 후공이면 첫 공격을 막을 수단을 남기세요.",
      ],
      [
        "모험 중 선택",
        "주문을 쓰기 전에 복사 받을 최강 아군이 누구인지 확인하세요.",
      ],
    ],
    growth: [
      [
        "첫 목표 / 2성 타락의 선물",
        "시작 마나가 늘면 베푸는 자 등 초반 카드를 더 일찍 쓸 수 있습니다.",
      ],
      [
        "3성 / 역병의 축복 II",
        "강화되는 효과 / 아군에게 단일 대상 주문을 사용하면 최강인 아군에게도 똑같이 적용됩니다.",
      ],
    ],
    builds: [
      {
        title: "숨겨진 고서 / 비밀 기술",
        condition: "유물 슬롯 3개",
        slots: ["R0113", "R0085", "R0037"],
        tip: "숨겨진 고서로 채운 주문 마나로 작은 버프를 먼저 얹고 용맹의 찬가(배가된 용기)를 쓰면, 비밀 기술과 3성 효과가 겹쳐 공격력이 크게 뛰어오릅니다.",
      },
      {
        title: "용맹의 찬가 / 사라진 양피지",
        condition: "유물 슬롯 3개",
        slots: ["R0037", "R0015", "R0001"],
        tip: "사라진 양피지 마나로 배가된 용기를 바로 써서 바루스 공격력을 키우고, 첫 공격 후 레벨 업해 크라운가드 유산 결집으로 한 번 더 공격해 마무리하세요.",
      },
    ],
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
