import { edition } from "../edition";
import wiki from "@/content/sources/wiki/nidalee.json";
import relicGuide from "@/content/sources/runeterra-relics/nidalee.json";
import regional from "@/content/sources/dcinside/680513.json";

export default edition(
  {
    revision: { version: "1.0.0", patch: "7.12", reviewedAt: "2026-12-17" },
    overview: {
      headline: "매복 비용까지 남겨 두세요",
      intro: "수풀로 낸 뒤 상대가 방어를 정하면 변신해 공격력을 올리세요.",
      win: "레벨 업 조건 / 소환된 상태에서 다른 아군 넷을 소환하거나 변신시켜야 합니다.",
    },
    tactics: [
      [
        "첫 손패",
        "초반 후보는 가시멧돼지 / 전지형 돌격대원 / 사막 결투입니다. 선공이면 먼저 낼 유닛을, 후공이면 첫 공격을 막을 수단을 남기세요.",
      ],
      [
        "모험 중 선택",
        "변신시킬 마나 없이 수풀 상태로 전투에 내보내면 쉽게 끊기니 마나를 남겨 두세요.",
      ],
    ],
    growth: [
      [
        "첫 목표 / 2성 가장 위험한 사냥감",
        "시작 마나가 늘면 가시멧돼지 등 초반 카드를 더 일찍 쓸 수 있습니다.",
      ],
      [
        "3성 / 적자생존 II",
        "강화되는 효과 / 아군이 변신하면 해당 아군에게 +1|+1 및 여파 효과를 부여합니다. 이번 라운드에 처음으로 변신한 경우, 해당 아군과 똑같은 복사본을 하루살이 상태로 소환합니다.",
      ],
    ],
    builds: [
      {
        title: "형태변환기 / 유령 가위",
        condition: "유물 슬롯 3개",
        slots: ["R0081", "R0092", "R0015"],
        tip: "사라진 양피지로 매복·변신 마나를 확보하고 니달리 오른쪽에 추종자를 두면, 형태변환기 변신과 유령 가위 하루살이 복제가 함께 발동해 3성 효과를 극대화합니다.",
      },
      {
        title: "폭풍의 검 / 사라진 양피지",
        condition: "유물 슬롯 3개",
        slots: ["R0031", "R0015", "R0001"],
        tip: "공격 토큰을 먼저 쓴 뒤 레벨 업해야 폭풍의 검 기절과 크라운가드 유산 결집을 아깝지 않게 활용합니다.",
      },
    ],
  },
  {
    wiki,
    relicGuide,
    regional,
    cardSet: {
      title: "Data Dragon 카드",
      url: "https://dd.b.pvp.net/7_12_0/set7b/ko_kr/data/set7b-ko_kr.json",
    },
  },
);
