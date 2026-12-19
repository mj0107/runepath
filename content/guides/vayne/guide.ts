import { edition } from "../edition";
import wiki from "@/content/sources/wiki/vayne.json";
import relicGuide from "@/content/sources/runeterra-relics/vayne.json";
import regional from "@/content/sources/dcinside/652160.json";

export default edition(
  {
    revision: { version: "1.0.0", patch: "7.12", reviewedAt: "2026-12-17" },
    overview: {
      headline: "구르기로 공격을 한 번 더 여세요",
      intro:
        "일반 공격을 마친 뒤 장비를 장착할 아군에게 구르기를 써서 공격 횟수를 늘리세요.",
      win: "베인이 소환된 상태에서 아군이 4번 공격하면 레벨 업합니다. 레벨 업하면 매 라운드 생성되는 구르기의 비용이 0이 되어 추가 공격을 계속 열기 쉽습니다.",
    },
    tactics: [
      [
        "첫 손패",
        "굳건한 엘킨과 열성적인 기동대 기사를 우선 남겨 초반부터 장비를 장착하고 공격할 아군을 확보하세요. 물고기 싸움은 비용이 3이라 상대 핵심 유닛을 바로 잘라야 할 때만 남기는 편이 좋습니다.",
      ],
      [
        "운영 주의점",
        "첫 전투에서 살아남을 만큼 튼튼한 유닛으로 공격해야 그 뒤 구르기로 안전하게 한 번 더 공격할 수 있습니다.",
      ],
    ],
    growth: [
      [
        "2성 어둠 사냥꾼",
        "시작 마나가 1 늘어나 초반부터 베인과 장비를 함께 쓰기 편해집니다. 아군이 장비를 장착할 때마다 그 라운드에 정찰을 얻어 한 라운드에 여러 번 공격하며 레벨 업을 앞당길 수 있습니다.",
      ],
      [
        "3성 무슨 쓸모가 있을 텐데... II",
        "1성과 같은 조건으로 황금 뒤집개를 생성하지만 3성에서는 무작위 키워드 하나가 추가로 붙습니다. 공격할 아군에게 장착할 때마다 키워드까지 함께 챙길 수 있어 교전력이 올라갑니다.",
      ],
    ],
    builds: [
      {
        title: "별에게 선택받은 자 / 죽음의 항거",
        condition: "유물 슬롯 3개",
        slots: ["R0058", "R0059", "R0113"],
        tip: "죽음의 항거 덕분에 공격 중 죽지 않는 베인에게 황금 뒤집개와 장비를 갈아 끼워 별에게 선택받은 자의 운명과 증강을 발동하세요. 숨겨진 고서로 주문 마나를 회복하면 구르기로 추가 공격을 안전하게 이어 갈 수 있습니다.",
      },
      {
        title: "구인수의 격노검 / 로렌트가 무기 보관인",
        condition: "유물 슬롯 3개",
        slots: ["R0024", "R0023", "R0015"],
        tip: "로렌트가 무기 보관인의 도전자로 약한 적을 끌어내며 구르기로 반복 공격하세요. 사라진 양피지로 채운 주문 마나를 보태면 구인수의 격노검 능력치를 안정적으로 쌓을 수 있습니다.",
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
