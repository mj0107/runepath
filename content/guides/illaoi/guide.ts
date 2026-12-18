import { edition } from "../edition";
import wiki from "@/content/sources/wiki/illaoi.json";
import relicGuide from "@/content/sources/runeterra-relics/illaoi.json";
import regional from "@/content/sources/dcinside/680511.json";

export default edition(
  {
    revision: { version: "1.0.0", patch: "7.12", reviewedAt: "2026-12-17" },
    overview: {
      headline: "공격하기 전까지 촉수를 살려 두세요",
      intro:
        "공격할 때마다 촉수를 키우고, 일라오이가 촉수의 공격력만큼 강해져 큰 피해를 주도록 하세요.",
      win: "레벨 업 조건 / 소환된 상태에서 이 유닛 또는 아군 촉수가 피해를 15 이상 입혀야 합니다.",
    },
    tactics: [
      [
        "첫 손패",
        "초반 후보는 경계하는 성상 / 툴툴민달팽이 / 기도 응답입니다. 선공이면 먼저 낼 유닛을, 후공이면 첫 공격을 막을 수단을 남기세요.",
      ],
      [
        "모험 중 선택",
        "작은 적을 막으려고 큰 촉수를 잃으면 다음 공격도 약해집니다.",
      ],
    ],
    growth: [
      [
        "첫 목표 / 2성 영혼의 시험",
        "시작 마나가 늘면 경계하는 성상 등 초반 카드를 더 일찍 쓸 수 있습니다.",
      ],
      [
        "3성 / 고대신의 예언자 II",
        "강화되는 효과 / 아군이 공격 시 촉수 소환을 3회 합니다.",
      ],
    ],
    builds: [
      {
        title: "혹독한 가르침 / 크라운가드 유산",
        condition: "유물 슬롯 3개",
        slots: ["R0181", "R0001", "R0079"],
        tip: "혹독한 가르침으로 촉수를 키우고(방어 시 최강 촉수가 대신 타격), 부흐루의 영혼의 압도·분노를 받은 촉수로 첫 공격부터 레벨 업·결집까지 노리세요.",
      },
      {
        title: "돌풍 / 크라운가드 유산",
        condition: "유물 슬롯 3개",
        slots: ["R0050", "R0001", "R0059"],
        tip: "죽음의 항거로 공격 중 생존을 보장한 채 돌풍의 정찰로 촉수를 두 번 키우고, 레벨 업 결집 공격으로 마무리하세요.",
      },
    ],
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
