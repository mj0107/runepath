import { edition } from "../edition";
import wiki from "@/content/sources/wiki/anivia.json";
import relicGuide from "@/content/sources/runeterra-relics/anivia.json";
import regional from "@/content/sources/dcinside/652161.json";

export default edition(
  {
    revision: { version: "1.0.0", patch: "7.12", reviewedAt: "2026-12-17" },
    overview: {
      headline: "원소 주문으로 각성을 앞당기세요",
      intro:
        "원소 주문과 스킬로 마나 보석을 빠르게 늘린 뒤 애니비아의 공격 스킬로 적 전체에 피해를 줍니다.",
      win: "각성 조건을 채우면 애니비아가 레벨 업합니다. 레벨 업하면 공격 시 모든 적 유닛과 적 넥서스에 입히는 피해가 1에서 2로 늘어납니다.",
    },
    tactics: [
      [
        "첫 손패",
        "초반 방어에 강한 2비용 뼈 점술가와 각성 뒤 6/6 압도 유닛이 되는 떠돌이 주술사를 우선 남기세요. 매서운 바람은 비용이 5로 무거우니 당장 방어가 급한 상대가 아니라면 돌려보내는 편이 낫습니다.",
      ],
      [
        "운영 주의점",
        "애니비아가 쓰러지면 얼음불사조 알로 변해 다음 라운드까지 버텨야 합니다. 알이 깨어나기 전에 전장이 밀리지 않도록 방어 유닛을 남겨 두세요.",
      ],
    ],
    growth: [
      [
        "2성 빙하 범람",
        "시작 마나가 1 늘어나 초반 2비용 유닛 전개와 주문 사용이 한결 수월해집니다. 각성한 뒤에는 마나 보석을 추가로 얻는 대신 아군 모두에게 +1|+1을 부여해 후반 전장 힘도 커집니다.",
      ],
      [
        "3성 겨울의 은혜 II",
        "1성에서는 원소 주문이나 스킬을 써도 다음 라운드 임시 마나 보석 하나만 얻지만 3성에서는 영구적인 빈 마나 보석을 얻습니다. 각성 도달 시점이 크게 앞당겨집니다.",
      ],
    ],
    builds: [
      {
        title: "화학공학 복제기 / 수호 천사",
        condition: "유물 슬롯 3개",
        slots: ["R0048", "R0007", "R0089"],
        tip: "마나 보석이 6개 이상 모이면 화학공학 복제기로 주문을 두 번 써서 적 유닛을 정리하세요. 애니비아가 수호 천사로 부활할 수 있도록 전장 한 칸은 비워 두세요.",
      },
    ],
  },
  {
    wiki,
    relicGuide,
    regional,
    cardSet: {
      title: "Data Dragon 카드",
      url: "https://dd.b.pvp.net/7_12_0/set1/ko_kr/data/set1-ko_kr.json",
    },
  },
);
