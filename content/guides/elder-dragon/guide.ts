import { edition } from "../edition";
import wiki from "@/content/sources/wiki/elder-dragon.json";
import relicGuide from "@/content/sources/runeterra-relics/elder-dragon.json";
import regional from "@/content/sources/dcinside/680514.json";

export default edition(
  {
    revision: { version: "1.0.0", patch: "7.12", reviewedAt: "2026-12-17" },
    overview: {
      headline: "기본 비용이 6 이상인 유닛을 먼저 찾으세요",
      intro:
        "비용이 줄어든 대형 유닛을 전개하고 용의 은혜로 능력치와 키워드를 보태 공격력 합계를 높입니다.",
      win: "공격한 아군 공격력의 합이 75 이상에 도달하면 장로 드래곤이 레벨 업합니다. 레벨 업하면 능력치가 30/30이 되고 상대가 막을 수 없어 그대로 경기를 끝냅니다.",
    },
    tactics: [
      [
        "첫 손패",
        "쓰러지면서 통찰력의 문장으로 마나를 늘려 주는 푸른 파수꾼과 손패의 대형 유닛에 주문 방어막이나 압도를 붙여 주는 홍옥안의 요술사를 우선 남기세요. 날카로운 시야는 초반 교전을 버티거나 포착 불가 적을 막아야 할 때 유용합니다.",
      ],
      [
        "모험 중 선택",
        "비용이 6 이상인 대형 유닛을 고르더라도 초반을 버틸 저비용 방어 유닛과 마나 보충 수단까지 전부 빼지는 마세요. 대형 유닛이 나오기 전에 넥서스 체력이 크게 깎이지 않게 균형을 맞추는 편이 안전합니다.",
      ],
    ],
    growth: [
      [
        "2성 드래곤의 성위",
        "시작 마나가 1 늘고 기본 비용이 6 이상인 아군을 낼 때마다 무작위 용의 은혜 하나가 추가로 붙습니다. 대형 유닛 하나가 용의 은혜를 두 개씩 받으며 나와 장로 드래곤의 비용 감소도 훨씬 빨라집니다.",
      ],
      [
        "3성 고룡 II",
        "기본 비용이 6 이상인 아군의 비용이 1 대신 2씩 줄어듭니다. 6비용 유닛을 4마나로 낼 수 있어 중반부터 매 라운드 대형 유닛을 몰아치기 쉬워집니다.",
      ],
    ],
    builds: [
      {
        title: "별벼림 건틀릿 / 정지 명령",
        condition: "유물 슬롯 3개",
        slots: ["R0082", "R0108", "R0066"],
        tip: "별벼림 건틀릿의 시작 마나로 기본 비용이 6 이상인 대형 유닛을 일찍 꺼내세요. 장로 드래곤이 나오면 정지 명령으로 최강인 적을 바로 끊고 차원문 친구들이 만드는 0비용 고비용 유닛 둘로 전장을 채울 수 있습니다.",
      },
      {
        title: "사라진 양피지 / 용맹의 찬가",
        condition: "유물 슬롯 3개",
        slots: ["R0015", "R0037", "R0048"],
        tip: "사라진 양피지로 주문 마나를 회복해 용맹의 찬가가 만든 배가된 용기를 바로 쓰세요. 마나 보석이 6개 이상 모이면 화학공학 복제기로 배가된 용기가 두 번 발동해 공격력이 네 배로 뛰어오릅니다.",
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
