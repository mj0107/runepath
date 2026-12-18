import { edition } from "../edition";
import wiki from "@/content/sources/wiki/hecarim.json";
import relicGuide from "@/content/sources/runeterra-relics/hecarim.json";
import regional from "@/content/sources/dcinside/652162.json";

export default edition(
  {
    revision: { version: "1.0.0", patch: "7.12", reviewedAt: "2026-12-17" },
    overview: {
      headline: "하루살이가 사라지기 전에 공격하세요",
      intro:
        "하루살이 아군으로 여러 번 공격해 레벨 업 조건을 채우고, 헤카림의 하루살이 강화 효과를 살려 공격하세요.",
      win: "레벨 업 조건 / 하루살이 상태인 아군으로 일곱 번 이상 공격해야 합니다.",
    },
    tactics: [
      [
        "첫 손패",
        "초반 후보는 울부짖는 야수 / 순진한 섬사람 / 어렴풋한 광경입니다. 선공이면 먼저 낼 유닛을, 후공이면 첫 공격을 막을 수단을 남기세요.",
      ],
      ["모험 중 선택", "수비에 쓸 일반 유닛까지 전부 공격에 보내지 마세요."],
    ],
    growth: [
      [
        "첫 목표 / 2성 그림자의 맹습",
        "시작 마나가 늘면 울부짖는 야수 등 초반 카드를 더 일찍 쓸 수 있습니다.",
      ],
      [
        "3성 / 파멸의 돌격 II",
        "강화되는 효과 / 하루살이 아군이 공격 시, 하루살이 아군 모두에게 어디에 있든 +1|+0을 부여합니다.",
      ],
    ],
    builds: [
      {
        title: "죽음의 항거 / 헤카림의 미늘창",
        condition: "6성 / 유물 슬롯 3개",
        slots: ["R0059", "R0183", "R0080"],
        tip: "헤카림의 미늘창으로 소환한 상어 전차 등 하루살이를 공격에 함께 보내고, 아군 전체 압도와 죽음의 항거 무적으로 안전하게 넥서스를 뚫으세요.",
      },
      {
        title: "폭풍의 검 / 크라운가드 유산",
        condition: "3성 / 유물 슬롯 3개",
        slots: ["R0031", "R0001", "R0045"],
        tip: "공격 중 레벨 업하면 폭풍의 검 기절과 크라운가드 유산 결집이 이어집니다. 타락한 별 조각으로 어차피 사라질 하루살이를 흡수해 헤카림을 키우세요.",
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
