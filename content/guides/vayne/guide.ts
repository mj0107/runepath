import { edition } from "../edition";
import wiki from "@/content/sources/wiki/vayne.json";
import relicGuide from "@/content/sources/runeterra-relics/vayne.json";
import regional from "@/content/sources/dcinside/652160.json";

export default edition(
  {
    revision: { version: "1.0.0", patch: "7.12", reviewedAt: "2026-12-17" },
    overview: {
      headline: "구르기로 공격을 한 번 더 여세요",
      intro: "일반 공격을 마친 뒤 장비를 장착할 공격수에게 구르기를 쓰세요.",
      win: "레벨 업 조건 / 소환된 상태에서 4번 공격해야 합니다.",
    },
    tactics: [
      [
        "첫 손패",
        "초반 후보는 굳건한 엘킨 / 열성적인 기동대 기사 / 물고기 싸움입니다. 선공이면 먼저 낼 유닛을, 후공이면 첫 공격을 막을 수단을 남기세요.",
      ],
      [
        "모험 중 선택",
        "첫 전투에서 살아남을 수 있는 튼튼한 유닛으로 공격해야, 그 뒤 구르기로 한 번 더 안전하게 공격할 수 있습니다.",
      ],
    ],
    growth: [
      [
        "첫 목표 / 2성 어둠 사냥꾼",
        "시작 마나가 늘면 굳건한 엘킨 등 초반 카드를 더 일찍 쓸 수 있습니다.",
      ],
      [
        "3성 / 무슨 쓸모가 있을 텐데... II",
        "강화되는 효과 / 라운드 시작: 공격 토큰이 있고 손에 있는 장비가 2개 미만이라면 황금 뒤집개 하나를 생성하고 무작위 키워드 하나를 부여합니다.",
      ],
    ],
    builds: [
      {
        title: "별에게 선택받은 자 / 죽음의 항거",
        condition: "유물 슬롯 3개",
        slots: ["R0058", "R0059", "R0113"],
        tip: "죽음의 항거로 공격 중 죽지 않는 베인에게 황금 뒤집개·장비를 갈아 끼우며 운명·증강을 터뜨리고, 구르기로 안전하게 추가 공격을 이어 가세요.",
      },
      {
        title: "구인수의 격노검 / 로렌트가 무기 보관인",
        condition: "유물 슬롯 3개",
        slots: ["R0024", "R0023", "R0015"],
        tip: "로렌트가 무기 보관인의 도전자로 약한 적을 끌어내며 구르기로 반복 공격해, 구인수의 격노검 능력치를 계속 누적하세요.",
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
