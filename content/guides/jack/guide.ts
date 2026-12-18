import { edition } from "../edition";
import wiki from "@/content/sources/wiki/jack.json";
import relicGuide from "@/content/sources/runeterra-relics/jack.json";
import regional from "@/content/sources/dcinside/680511.json";

export default edition(
  {
    revision: { version: "1.0.0", patch: "7.12", reviewedAt: "2026-12-17" },
    overview: {
      headline: "마나를 먼저 쓴 뒤 동전을 나눠 쓰세요",
      intro: "공격 전에 마나를 여러 번 회복해 아군 전체의 공격력을 높이세요.",
      win: "레벨 업 조건 / 한 라운드에 마나를 12 이상 사용해야 합니다.",
    },
    tactics: [
      [
        "첫 손패",
        "초반 후보는 소매치기 / 미치광이 늙은 뱁즈 / 혀어어어업상입니다. 선공이면 먼저 낼 유닛을, 후공이면 첫 공격을 막을 수단을 남기세요.",
      ],
      [
        "모험 중 선택",
        "추가 공격을 노린다면 첫 공격에서 잭이 살아남을 적을 고르세요.",
      ],
    ],
    growth: [
      [
        "첫 목표 / 2성 물고기와의 동침",
        "시작 마나가 늘면 소매치기 등 초반 카드를 더 일찍 쓸 수 있습니다.",
      ],
      [
        "3성 / 상황을 바꾸다 II",
        "강화되는 효과 / 마나를 회복하면 이 라운드에 모든 아군에게 +1|+0을 일시 부여하고 모든 적에게 피해를 1 입힙니다.",
      ],
    ],
    builds: [
      {
        title: "죽음의 항거 / 응축기",
        condition: "유물 슬롯 3개",
        slots: ["R0059", "R0075", "R0058"],
        tip: "죽음의 항거로 공격 중 죽지 않는 잭으로 계속 타격해 동전을 만들고, 공격 라운드에 동전으로 마나를 회복해 3성 전체 강화와 피해를 몰아치세요.",
      },
      {
        title: "대장군의 대책 / 무덤지기의 삽",
        condition: "유물 슬롯 3개",
        slots: ["R0020", "R0014", "R0019"],
        tip: "광전사의 죔쇠로 피해를 버틸 때마다 잭을 +2|+2 키우고, 대장군의 대책 챔피언 주문과 일회용 카드에 회복한 마나를 쓰세요.",
      },
    ],
  },
  {
    wiki,
    relicGuide,
    regional,
    cardSet: {
      title: "Data Dragon 카드",
      url: "https://dd.b.pvp.net/7_12_0/set7/ko_kr/data/set7-ko_kr.json",
    },
  },
);
