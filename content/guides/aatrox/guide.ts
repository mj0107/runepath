import { edition } from "../edition";
import wiki from "@/content/sources/wiki/aatrox.json";
import relicGuide from "@/content/sources/runeterra-relics/aatrox.json";
import regional from "@/content/sources/dcinside/680514.json";

export default edition(
  {
    revision: { version: "1.0.0", patch: "7.12", reviewedAt: "2026-12-17" },
    overview: {
      headline: "장비를 든 아군으로 먼저 타격하세요",
      intro:
        "저비용 추종자에게 다르킨 장비를 장착해 타격할 때마다 손에 있는 카드 비용을 줄이세요.",
      win: "세계의 종결자 카드를 사용하면 아트록스가 레벨 업합니다. 레벨 업하면 압도를 얻고 다르킨 아군의 비용이 5 줄어듭니다.",
    },
    tactics: [
      [
        "첫 손패",
        "1비용 유닛인 버림받은 바카이와 굳건한 엘킨을 우선 남기면 첫 라운드부터 장비를 장착해 타격하기 쉽습니다. 격렬한 불협화음은 장비를 한 번 장착한 뒤에 두 번 발동하므로 초반 적 유닛을 끊을 때 유용합니다.",
      ],
      [
        "운영 주의점",
        "손에 장비만 남으면 전개할 유닛이 없어 초반에 밀립니다. 장비를 장착할 저비용 유닛을 함께 챙겨 두세요.",
      ],
    ],
    growth: [
      [
        "2성 타락한 무기",
        "시작 마나가 1 늘고 게임 시작 시 손에 무작위 다르킨 장비 두 장이 생깁니다. 첫 라운드부터 유닛을 내고 곧바로 장비를 장착해 카드 비용을 줄이기 시작할 수 있습니다.",
      ],
      [
        "3성 지옥 사슬 II",
        "장비를 장착한 아군이 타격할 때마다 손에 있는 무작위 카드 한 장의 비용이 1 대신 2씩 줄어듭니다. 아트록스와 세계의 종결자를 훨씬 일찍 낼 수 있습니다.",
      ],
    ],
    builds: [
      {
        title: "숨겨진 고서 / 기동대의 명령",
        condition: "유물 슬롯 3개",
        slots: ["R0113", "R0164", "R0080"],
        tip: "기동대의 명령으로 정찰을 얻어 한 라운드에 두 번 공격하며 타격 횟수를 쌓으세요. 내면의 야수로 아군 전체에 압도가 붙어 상대가 방어해도 남는 피해를 넥서스에 넣기 쉽습니다.",
      },
      {
        title: "대장군의 대책 / 감시자의 판금",
        condition: "유물 슬롯 3개",
        slots: ["R0020", "R0159", "R0019"],
        tip: "대장군의 대책으로 매 라운드 얻는 챔피언 주문으로 교전을 반복하세요. 피해를 버틸 때마다 감시자의 판금과 광전사의 죔쇠가 발동해 능력치가 오르고 키워드도 함께 쌓입니다.",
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
