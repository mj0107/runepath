import { edition } from "../edition";
import wiki from "@/content/sources/wiki/kayle.json";
import relicGuide from "@/content/sources/runeterra-relics/kayle.json";
import regional from "@/content/sources/dcinside/680512.json";

export default edition(
  {
    revision: { version: "1.0.0", patch: "7.12", reviewedAt: "2026-12-17" },
    overview: {
      headline: "강화된 유닛을 여럿 보내세요",
      intro: "공격력이 오른 아군으로 공격을 반복해 손에 있는 케일을 키우세요.",
      win: "레벨 업 조건 / 라운드 시작: 이 유닛의 공격력이 11 이상이어야 합니다.",
    },
    tactics: [
      [
        "첫 손패",
        "초반 후보는 베푸는 자 / 희생하는 학자 / 방호의 도약입니다. 선공이면 먼저 낼 유닛을, 후공이면 첫 공격을 막을 수단을 남기세요.",
      ],
      [
        "모험 중 선택",
        "기본 공격력만 높은 유닛보다는 주문이나 효과로 능력치를 올릴 수 있는 카드를 고르세요.",
      ],
    ],
    growth: [
      [
        "첫 목표 / 2성 신성한 중재",
        "시작 마나가 늘면 베푸는 자 등 초반 카드를 더 일찍 쓸 수 있습니다.",
      ],
      [
        "3성 / 축복 공유 II",
        "강화되는 효과 / 전장에 있는 아군에게 능력치를 일시 부여 또는 부여하면 손에 있는 무작위 아군 하나에게 동일한 능력치를 부여합니다(손에 없는 경우 내 덱의 맨 위에 있는 아군에게 부여).",
      ],
    ],
    builds: [
      {
        title: "비밀 기술 / 정지 명령",
        condition: "6성 / 유물 슬롯 3개",
        slots: ["R0085", "R0108", "R0080"],
        tip: "비밀 기술로 주문 강화 수치를 두 배로 늘리고, 여러 공격수에게 나눠 주어 내면의 야수 압도로 넥서스까지 뚫으세요.",
      },
      {
        title: "비밀 기술 / 용맹의 찬가",
        condition: "유물 슬롯 3개",
        slots: ["R0085", "R0037", "R0048"],
        tip: "케일이 충분히 자란 뒤 용맹의 찬가(배가된 용기)를 쓰면, 비밀 기술과 화학공학 복제기가 겹쳐 공격력이 폭발적으로 뛰어오릅니다.",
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
