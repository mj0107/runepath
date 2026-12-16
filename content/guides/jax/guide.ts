import { edition } from "../edition";
import wiki from "@/content/sources/wiki/jax.json";
import relicGuide from "@/content/sources/runeterra-relics/jax.json";
import regional from "@/content/sources/dcinside/680514.json";

export default edition(
  {
    revision: { version: "1.0.0", patch: "7.12", reviewedAt: "2026-12-17" },
    overview: {
      headline: "공격 전에 장비를 나눠 주세요",
      intro:
        "장착한 아군을 여럿 보내 공격 강화를 받고 잭스의 레벨 업을 준비하세요.",
      win: "레벨 업 조건 / 장비를 장착하고 공격한 아군 공격력의 합이 16 이상이어야 합니다. ",
    },
    tactics: [
      [
        "첫 손패",
        "초반 후보는 피에 굶주린 약탈자 / 아이오니아의 낚시 대가 / 받아봐!입니다. 선공이면 먼저 낼 유닛을, 후공이면 첫 공격을 막을 수단을 남기세요.",
      ],
      [
        "모험 중 선택",
        "장비가 있는 유닛이 쓰러지면 다음 공격 전에 다른 아군에게 옮기세요.",
      ],
    ],
    growth: [
      [
        "첫 목표 / 2성 가차없는 맹공",
        "시작 마나가 늘면 피에 굶주린 약탈자 등 초반 카드를 더 일찍 쓸 수 있습니다.",
      ],
      [
        "3성 / 이케시아의 마지막 불빛 II",
        '강화되는 효과 / 모든 아군이 "공격: +1|+1을 얻습니다. 장착한 상태라면 장비에 +2|+0을 부여합니다." 효과를 가집니다.',
      ],
    ],
    builds: [
      {
        title: "내면의 야수 / 크라운가드 유산",
        condition: "유물 슬롯 3개",
        slots: ["R0080", "R0001", "R0112"],
        tip: "첫 공격으로 레벨 업을 달성해 결집 후 압도로 다시 공격하세요.",
      },
      {
        title: "크라운가드 유산 / 로렌트가 무기 보관인",
        condition: "유물 슬롯 3개",
        slots: ["R0001", "R0023", "R0025"],
        tip: "도전자로 단단한 적을 빼내고 다른 공격수의 압도 피해를 높이세요.",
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
