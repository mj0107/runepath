import { edition } from "../edition";
import wiki from "@/content/sources/wiki/neeko.json";
import relicGuide from "@/content/sources/runeterra-relics/neeko.json";
import regional from "@/content/sources/dcinside/680514.json";

export default edition(
  {
    revision: { version: "1.0.0", patch: "7.12", reviewedAt: "2026-12-17" },
    overview: {
      headline: "서로 다른 종족을 모으세요",
      intro:
        "다양한 종족을 전개해 비용을 아끼면서 공격에 참여한 종족 수를 빠르게 채우는 챔피언입니다.",
      win: "서로 다른 종족 6종 이상으로 공격하면 니코가 레벨 업하고 포착 불가를 얻습니다. 레벨 업할 때와 이후 공격할 때마다 종족에 속한 모든 아군이 어디에 있든 +1|+1을 받습니다.",
    },
    tactics: [
      [
        "첫 손패",
        "초반 전개를 맡을 2비용 유닛인 새끼 서리털가죽과 다발그물 직조거미를 우선 남기세요. 3비용 신속 주문 형상 분리는 적 주문에 처치될 핵심 아군을 살리거나 공격 시 종족 수를 보탤 때 챙겨 두면 유용합니다.",
      ],
      [
        "운영 주의점",
        "매 라운드 첫 비용 감소를 받으려면 전장에 아직 없는 종족부터 먼저 내세요. 이미 전장에 있는 중복 종족 유닛은 공격보다 초반 방어에 먼저 소모하는 편이 좋습니다.",
      ],
    ],
    growth: [
      [
        "2성 나 니코 아니다",
        "시작 마나가 1 늘어 1라운드부터 니코나 2비용 종족 유닛을 1성 비용 감소와 함께 여러 장 펼칠 수 있습니다. 종족이 있는 아군은 모두 여파를 얻고 종족이 없는 아군도 형상변환자가 되어 레벨 업과 넥서스 압박이 함께 쉬워집니다.",
      ],
      [
        "3성 야생의 조화 II",
        "라운드마다 처음 내는 새 종족 아군의 비용이 1 대신 2 줄어듭니다. 2비용 추종자를 무료로 깔고 비싼 유닛까지 두 라운드 일찍 꺼내며 전장을 빠르게 채울 수 있습니다.",
      ],
    ],
    builds: [
      {
        title: "메아리치는 영혼 / 이글거리는 광휘",
        condition: "유물 슬롯 3개",
        slots: ["R0061", "R0123", "R0052"],
        tip: "메아리치는 영혼으로 덱에 니코를 늘리고 비용이 줄어든 챔피언 주문으로 형상 분리를 반복하세요. 니코가 계속 새로 소환되면서 수호자의 보주의 서사급 아이템이 덱 전체에 빠르게 쌓입니다.",
      },
      {
        title: "메아리치는 영혼 / 공포분쇄 도끼",
        condition: "유물 슬롯 3개",
        slots: ["R0061", "R0097", "R0080"],
        tip: "공격 전에 서로 다른 종족 아군을 최대한 펼쳐 두세요. 2성 여파와 내면의 야수의 압도 및 종족 강화에 공포분쇄 도끼의 가속까지 겹쳐 전장 화력이 크게 올라갑니다.",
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
