import { edition } from "../edition";
import wiki from "@/content/sources/wiki/kayle.json";
import relicGuide from "@/content/sources/runeterra-relics/kayle.json";
import regional from "@/content/sources/dcinside/680512.json";

export default edition(
  {
    revision: { version: "1.0.0", patch: "7.12", reviewedAt: "2026-12-17" },
    overview: {
      headline: "강화된 유닛을 여럿 보내세요",
      intro: "공격력이 오른 아군으로 공격을 반복해 손에 있는 케일을 키우세요.",
      win: "라운드 시작 시 케일의 공격력이 11 이상이면 레벨 업합니다. 레벨 업하면 압도를 얻고 모든 아군에게 +1|+1을 부여하며 공격력이 16에 닿으면 추가 공격까지 얻어 승부를 끝내기 좋습니다.",
    },
    tactics: [
      [
        "첫 손패",
        "소환 시 보석을 주는 1비용 베푸는 자와 강화를 건 주문을 돌려받을 수 있는 2비용 희생하는 학자를 우선 남기세요. 아군에게 +1|+1을 주면서 적을 기절시키는 집중 주문 방호의 도약도 초반 전장 강화와 수비에 유용합니다.",
      ],
      [
        "모험 중 선택",
        "기본 공격력만 높은 유닛보다는 주문이나 효과로 능력치를 올릴 수 있는 카드를 고르세요.",
      ],
    ],
    growth: [
      [
        "2성 신성한 중재",
        "시작 마나가 1 늘어 초반 강화 유닛 전개와 5비용 케일 소환이 한 라운드 빨라집니다. 매 라운드 시작마다 손에 타곤의 축복이 들어오고 이미 손에 있으면 비용이 1씩 줄어 전장 강화 수단이 끊기지 않습니다.",
      ],
      [
        "3성 축복 공유 II",
        "전장 아군에게 능력치를 부여할 때 손패 아군이 받는 수치가 +1|+0 고정에서 부여한 능력치와 동일한 수치로 바뀝니다. 체력까지 함께 옮겨가고 큰 강화 주문 한 번으로 손의 케일과 아군을 한꺼번에 키울 수 있습니다.",
      ],
    ],
    builds: [
      {
        title: "비밀 기술 / 정지 명령",
        condition: "6성 / 유물 슬롯 3개",
        slots: ["R0085", "R0108", "R0080"],
        tip: "비밀 기술로 주문 강화 수치를 두 배로 늘린 뒤 여러 아군에게 나눠 공격력을 올려 주세요. 내면의 야수의 압도와 정지 명령의 자유 공격이 더해지면 적 넥서스까지 그대로 뚫어 낼 수 있습니다.",
      },
      {
        title: "비밀 기술 / 용맹의 찬가",
        condition: "유물 슬롯 3개",
        slots: ["R0085", "R0037", "R0048"],
        tip: "케일이 어느 정도 자란 뒤 용맹의 찬가가 만든 배가된 용기를 사용하세요. 비밀 기술의 두 배 강화와 화학공학 복제기의 주문 복제가 겹치면 케일의 공격력이 단숨에 크게 뛰어오릅니다.",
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
