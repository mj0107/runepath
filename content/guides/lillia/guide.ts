import { edition } from "../edition";
import wiki from "@/content/sources/wiki/lillia.json";
import relicGuide from "@/content/sources/runeterra-relics/lillia.json";
import regional from "@/content/sources/dcinside/680509.json";

export default edition(
  {
    revision: { version: "1.0.0", patch: "7.12", reviewedAt: "2026-12-17" },
    overview: {
      headline: "잠든 아군의 소환 효과를 다시 쓰세요",
      intro:
        "릴리아를 재소환해 영혼을 쌓고 상대의 공격이 끝난 뒤 다음 수면을 준비하세요.",
      win: "아군이나 명소를 열다섯 이상 소환하면 릴리아가 레벨 업합니다. 이후 다른 아군을 수면 상태로 만들면 즉시 깨어나며 영혼 효과까지 얻습니다.",
    },
    tactics: [
      [
        "첫 손패",
        "초반 전개를 맡을 꼬마 요정들과 녹색숲 파수꾼을 우선 남기세요. 4비용 신속 주문인 뇌진탕 유발자는 상대의 강한 공격을 기절로 끊고 용의 꼬리까지 보탤 때 유용합니다.",
      ],
      [
        "운영 주의점",
        "수비 직전에 마지막 방어 유닛을 재우지 마세요. 릴리아를 재울 때는 방어를 대신 막아 줄 아군을 남겨 두는 편이 안전합니다.",
      ],
    ],
    growth: [
      [
        "2성 너무 졸려요",
        "시작 마나가 1 늘어 1라운드부터 녹색숲 파수꾼이나 꼬마 요정들을 편하게 전개할 수 있습니다. 매 라운드 손에 피어나는 봉오리가 생기거나 비용이 줄어 아군을 꾸준히 재우고 깨우기도 쉽습니다.",
      ],
      [
        "3성 달콤한 꿈 II",
        "1성에서는 사용하지 않고 소환한 유닛에 영혼이 한 번 붙지만 3성에서는 두 번 붙습니다. 수면에서 깨어난 릴리아와 아군 능력치가 훨씬 빠르게 불어나 전장 싸움이 수월해집니다.",
      ],
    ],
    builds: [
      {
        title: "메아리치는 영혼 / 추적자의 검",
        condition: "유물 슬롯 3개",
        slots: ["R0061", "R0040", "R0040"],
        tip: "상대 전장에 적이 둘 이상 남았을 때 수면에서 릴리아를 깨우세요. 추적자의 검 두 개가 연속으로 발동해 적을 한꺼번에 정리할 수 있습니다.",
      },
      {
        title: "메아리치는 영혼 / 수호자의 보주",
        condition: "유물 슬롯 3개",
        slots: ["R0061", "R0052", "R0052"],
        tip: "불필요한 카드를 줄여 덱을 가볍게 유지하세요. 릴리아가 깨어날 때마다 수호자의 보주 두 개의 서사급 아이템이 핵심 카드에 몰립니다.",
      },
    ],
  },
  {
    wiki,
    relicGuide,
    regional,
    cardSet: {
      title: "Data Dragon 카드",
      url: "https://dd.b.pvp.net/7_12_0/set9/ko_kr/data/set9-ko_kr.json",
    },
  },
);
