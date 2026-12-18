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
      win: "레벨 업 조건 / 카드를 15장 이상 뽑아야 합니다.",
    },
    tactics: [
      [
        "첫 손패",
        "초반 후보는 당구 사기꾼 / 용병 / 명단입니다. 선공이면 먼저 낼 유닛을, 후공이면 첫 공격을 막을 수단을 남기세요.",
      ],
      [
        "모험 중 선택",
        "뽑은 일회용 카드를 쓸 마나가 없으면 라운드 끝에 사라지니, 마나가 부족하면 뽑기를 다음 라운드로 미루세요.",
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
        tip: "일회용 카드와 저렴해진 챔피언 주문을 연달아 써서, 별에게 선택받은 자(운명·증강)와 감시자의 판금으로 닐라를 크게 키우세요.",
      },
      {
        title: "메아리치는 영혼 / 찾아낸 행운",
        condition: "유물 슬롯 3개",
        slots: ["R0061", "R0062", "R0052"],
        tip: "메아리치는 영혼으로 덱에 섞인 닐라를 찾아낸 행운·수호자의 보주로 계속 뽑아 내면서 덱 전체에 서사급 아이템을 쌓으세요.",
      },
    ],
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
