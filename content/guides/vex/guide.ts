import { edition } from "../edition";
import wiki from "@/content/sources/wiki/vex.json";
import relicGuide from "@/content/sources/runeterra-relics/vex.json";
import regional from "@/content/sources/dcinside/652163.json";

export default edition(
  {
    revision: { version: "1.0.0", patch: "7.12", reviewedAt: "2026-12-17" },
    overview: {
      headline: "우울을 여러 적에게 나누세요",
      intro:
        "라운드가 바뀌기 전에 적들에게 우울을 붙여 두고 가속으로 다음 공격을 약화하세요.",
      win: "우울 상태를 5번 이상 부여하면 벡스가 레벨 업합니다. 레벨 업 뒤에는 적이 우울을 얻을 때마다 한 번 더 쌓여 상대 전장을 빠르게 무력화할 수 있습니다.",
    },
    tactics: [
      [
        "첫 손패",
        "우울 요정과 기괴한 선물로 초반 방어선을 세우면서 상대 유닛에 우울을 미리 쌓으세요. 파이 던지기는 1비용 신속 주문이라 2성 이후 우울을 퍼뜨리고 위험한 페이스트리까지 챙기기 좋습니다.",
      ],
      [
        "모험 중 선택",
        "단일 대형 주문보다 여러 적에게 동시에 피해를 주는 광역 주문을 우선 챙기세요.",
      ],
    ],
    growth: [
      [
        "2성 심리적 전투",
        "시작 마나가 1 늘어나고 주문과 스킬로 적에게 입히는 피해가 우울 형태로 적용됩니다. 모든 피해 주문이 곧바로 우울 부여 수단이 되어 벡스의 레벨 업과 적 약화가 훨씬 수월해집니다.",
      ],
      [
        "3성 커지는 어둠 II",
        "1성에서는 공격 토큰이 있는 라운드에만 모든 적을 가속하지만 3성에서는 매 라운드 시작마다 발동합니다. 방어 라운드에도 우울이 한 번씩 더 쌓여 상대 공격력을 꾸준히 깎아낼 수 있습니다.",
      ],
    ],
    builds: [
      {
        title: "사기 주사위 / 대형 화기",
        condition: "유물 슬롯 3개",
        slots: ["R0115", "R0111", "R0109"],
        tip: "사기 주사위의 다시 받기로 광역 피해 능력을 찾고 얼음 무덤에서 벡스가 합류할 때까지 버티세요. 대형 화기의 추가 피해 1이 더해지면 주문 한 장으로 적 유닛 여럿에게 우울을 넓게 퍼뜨릴 수 있습니다.",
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
