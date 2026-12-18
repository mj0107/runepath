import { edition } from "../edition";
import wiki from "@/content/sources/wiki/evelynn.json";
import relicGuide from "@/content/sources/runeterra-relics/evelynn.json";
import regional from "@/content/sources/dcinside/680514.json";

export default edition(
  {
    revision: { version: "1.0.0", patch: "7.12", reviewedAt: "2026-12-17" },
    overview: {
      headline: "껍데기를 한 번에 하나씩 쓰세요",
      intro: "이블린의 레벨 업을 반복할 수 있게 초반 사망 수를 관리하세요.",
      win: "레벨 업 조건 / 소환된 상태에서 나 또는 아군이 아군 껍데기를 처치하면 이 유닛이 이 라운드에 해당 껍데기의 이로운 키워드를 일시 획득하고 레벨 업합니다.",
    },
    tactics: [
      [
        "첫 손패",
        "초반 후보는 간수의 사냥감 / 멈추지 않는 보초 / 증오의 가시입니다. 선공이면 먼저 낼 유닛을, 후공이면 첫 공격을 막을 수단을 남기세요.",
      ],
      ["모험 중 선택", "이블린이 나오기 전까지는 아군이 불필요하게 죽지 않도록 교전을 아끼세요."],
    ],
    growth: [
      [
        "첫 목표 / 2성 영원한 사랑",
        "시작 마나가 늘면 간수의 사냥감 등 초반 카드를 더 일찍 쓸 수 있습니다.",
      ],
      [
        "3성 / 황홀의 절정 II",
        "강화되는 효과 / 아군 챔피언이 레벨 업할 때 모든 아군에게 어디에 있든 +2|+2를 부여합니다.",
      ],
    ],
    builds: [
      {
        title: "세이렌의 부름 / 폭풍의 검",
        condition: "유물 슬롯 3개",
        slots: ["R0117", "R0031", "R0001"],
        tip: "이블린을 내기 전 먼저 공격한 뒤, 레벨 업(폭풍의 검 전체 기절·크라운가드 유산 결집)으로 상대 수비가 막힌 틈에 한 번 더 공격하세요.",
      },
      {
        title: "스웨인의 까마귀 군대 / 장전된 화약",
        condition: "유물 슬롯 3개",
        slots: ["R0104", "R0065", "R0031"],
        tip: "게임 시작 피해(약탈)로 이블린을 일찍 내고, 첫 레벨 업 때 폭풍의 검 전체 기절로 상대의 거센 공격을 끊으세요.",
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
