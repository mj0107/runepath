import { edition } from "../edition";
import wiki from "@/content/sources/wiki/nilah.json";
import relicGuide from "@/content/sources/runeterra-relics/nilah.json";
import regional from "@/content/sources/dcinside/680511.json";

export default edition(
  {
    revision: { version: "1.0.0", patch: "7.12", reviewedAt: "2026-12-17" },
    overview: {
      headline: "일회용부터 사용하세요",
      intro:
        "뽑기 전에 손패를 비우고 이번 라운드에 쓸 수 있는 일회용 카드를 복사하세요.",
      win: "레벨 업 조건 / 카드를 15장 이상 뽑아야 합니다. ",
    },
    tactics: [
      [
        "첫 손패",
        "초반 후보는 당구 사기꾼 / 용병 / 명단입니다. 선공이면 먼저 낼 유닛을, 후공이면 첫 공격을 막을 수단을 남기세요.",
      ],
      [
        "모험 중 선택",
        "일회용을 뽑고도 쓸 마나가 없으면 그대로 잃습니다. 뽑는 시점을 늦추세요.",
      ],
    ],
    growth: [
      [
        "첫 목표 / 2성 수자원 재활용",
        "시작 마나가 늘면 당구 사기꾼 등 초반 카드를 더 일찍 쓸 수 있습니다.",
      ],
      [
        "3성 / 해방된 기쁨 II",
        "강화되는 효과 / 라운드마다 처음으로 사용하는 일회용 유닛이나 주문 2장을 복사합니다.",
      ],
    ],
    builds: [
      {
        title: "별에게 선택받은 자 / 감시자의 판금",
        condition: "유물 슬롯 3개",
        slots: ["R0058", "R0159", "R0061"],
        tip: "반복해서 카드를 써 닐라를 키우고 넥서스 피해 부담을 줄이세요.",
      },
      {
        title: "메아리치는 영혼 / 찾아낸 행운",
        condition: "유물 슬롯 3개",
        slots: ["R0061", "R0062", "R0052"],
        tip: "닐라 복사본을 다시 뽑아 소환할 때마다 덱에 강화 효과를 쌓으세요.",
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
      url: "https://dd.b.pvp.net/7_12_0/set8/ko_kr/data/set8-ko_kr.json",
    },
  },
);
