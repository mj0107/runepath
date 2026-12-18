import { edition } from "../edition";
import wiki from "@/content/sources/wiki/spirit-blossom-ahri.json";
import relicGuide from "@/content/sources/runeterra-relics/spirit-blossom-ahri.json";
import regional from "@/content/sources/dcinside/680516.json";

export default edition(
  {
    revision: { version: "1.0.0", patch: "7.12", reviewedAt: "2026-12-17" },
    overview: {
      headline: "주문을 쓰기 전에 여우불 자리를 비우세요",
      intro:
        "큰 주문으로 큰 여우불을 만들고 그 유닛이 공격이나 방어에 참여할 수 있게 주문을 미리 쓰세요.",
      win: "레벨 업 조건 / 하루살이 아군들이 피해를 25 이상 입혀야 합니다.",
    },
    tactics: [
      [
        "첫 손패",
        "초반 후보는 대련하는 제자 / 정기 도둑 / 운명의 꽃잎입니다. 선공이면 먼저 낼 유닛을, 후공이면 첫 공격을 막을 수단을 남기세요.",
      ],
      ["모험 중 선택", "비용을 0까지 줄이면 여우불이 나오지 않습니다."],
    ],
    growth: [
      [
        "첫 목표 / 2성 인도된 영혼",
        "시작 마나가 늘면 대련하는 제자 등 초반 카드를 더 일찍 쓸 수 있습니다.",
      ],
      [
        "3성 / 남은 정수 II",
        "강화되는 효과 / 비용이 1 이상인 주문을 사용하면 해당 주문의 비용과 같은 능력치의 여우불 하나를 소환합니다.",
      ],
    ],
    builds: [
      {
        title: "바위의 위력 / 별벼림 건틀릿",
        condition: "유물 슬롯 3개",
        slots: ["R0091", "R0082", "R0026"],
        rune: { id: "P0857" },
        tip: "별벼림 건틀릿 시작 마나로 초반부터 주문을 돌려 여우불을 꺼내고, 바위의 위력의 위엄(+0|+1)으로 여우불 공격력을 끌어올리세요.",
      },
      {
        title: "럭스의 찬란히 빛나는 지휘봉 / 별에게 선택받은 자",
        condition: "유물 슬롯 3개",
        slots: ["R0098", "R0058", "R0060"],
        rune: { id: "P0084", required: true },
        tip: "주문으로 여우불을 먼저 여럿 소환해 그림자의 사도로 아리 비용을 낮추고, 별에게 선택받은 자로 아리를 키워 압도·재생으로 밀어붙이세요.",
      },
    ],
  },
  {
    wiki,
    relicGuide,
    regional,
    cardSet: {
      title: "Data Dragon 카드",
      url: "https://dd.b.pvp.net/7_12_0/tpoc/ko_kr/data/tpoc-ko_kr.json",
    },
  },
);
