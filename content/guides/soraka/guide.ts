import { edition } from "../edition";
import wiki from "@/content/sources/wiki/soraka.json";
import relicGuide from "@/content/sources/runeterra-relics/soraka.json";
import regional from "@/content/sources/dcinside/680512.json";

export default edition(
  {
    revision: { version: "1.0.0", patch: "7.12", reviewedAt: "2026-12-17" },
    overview: {
      headline: "다친 아군을 살려 두세요",
      intro:
        "체력이 높은 아군으로 방어하고 소라카의 지원으로 회복을 반복하세요.",
      win: "레벨 업 조건 / 피해를 입은 아군을 4번 이상 치료해야 합니다.",
    },
    tactics: [
      [
        "첫 손패",
        "초반 후보는 베푸는 자 / 별치기 / 쉿입니다. 선공이면 먼저 낼 유닛을, 후공이면 첫 공격을 막을 수단을 남기세요.",
      ],
      [
        "모험 중 선택",
        "이미 체력이 가득 찬 아군보다 피해를 입은 아군을 오른쪽에 놓으세요.",
      ],
    ],
    growth: [
      [
        "첫 목표 / 2성 별의 응답",
        "별의 확산으로 여러 아군의 체력을 함께 관리하세요.",
      ],
      [
        "3성 / 번영 II",
        "강화되는 효과 / 내가 피해를 입은 아군 유닛의 체력을 회복시킬 때마다 체력 1당 해당 유닛이 +1|+1을 얻습니다(최대 +3|+3).",
      ],
    ],
    builds: [
      {
        title: "천상의 지팡이 / 잔인한 실험",
        condition: "유물 슬롯 3개",
        slots: ["R0153", "R0122", "R0159"],
        tip: "잔인한 실험으로 아군에 1피해를 주며 압도·여파를 붙인 뒤 소라카·별의 확산으로 회복하면, 3성(+3|+3)과 감시자의 판금·천상의 지팡이 결집이 함께 터집니다.",
      },
      {
        title: "잔인한 실험 / 바위의 위력",
        condition: "유물 슬롯 3개",
        slots: ["R0122", "R0091", "R0082"],
        tip: "별벼림 건틀릿 시작 마나와 바위의 위력으로 체력이 높은 아군을 일찍 펼쳐, 잔인한 실험의 1피해를 버티며 회복 성장을 쌓으세요.",
      },
    ],
  },
  {
    wiki,
    relicGuide,
    regional,
    cardSet: {
      title: "Data Dragon 카드",
      url: "https://dd.b.pvp.net/7_12_0/set3/ko_kr/data/set3-ko_kr.json",
    },
  },
);
