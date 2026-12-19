import { edition } from "../edition";
import wiki from "@/content/sources/wiki/pyke.json";
import relicGuide from "@/content/sources/runeterra-relics/pyke.json";
import regional from "@/content/sources/dcinside/680511.json";

export default edition(
  {
    revision: { version: "1.0.0", patch: "7.12", reviewedAt: "2026-12-17" },
    overview: {
      headline: "첫 공격 전에 덱 위를 확인하세요",
      intro:
        "예언으로 잠복 카드를 덱 맨 위에 놓고 매 라운드 공격해 파이크의 공격력을 키우세요.",
      win: "아군 파이크가 피해를 15 이상 입히면 레벨 업합니다. 이후 파이크가 적을 처치할 때마다 최약인 적을 연달아 타격해 전장을 정리하기 쉬워집니다.",
    },
    tactics: [
      [
        "첫 손패",
        "새끼상어와 붉은지느러미 망치주둥이를 우선 남겨 초반 공격과 약점 노출을 준비하세요. 피 묻은 미끼는 덱 맨 위에 칼날턱 무리를 올려 잠복 발동을 확정하는 데 유용합니다.",
      ],
      [
        "모험 중 선택",
        "잠복이 없는 카드를 많이 집으면 첫 공격에서 성장이 끊기기 쉽습니다.",
      ],
    ],
    growth: [
      [
        "2성 유령의 물건",
        "시작 마나가 1 늘고 공격 토큰을 받은 라운드마다 하루살이 새끼상어가 자동으로 소환됩니다. 손에 1비용 유닛이 없어도 첫 라운드부터 바로 공격해 잠복을 발동할 수 있습니다.",
      ],
      [
        "3성 심연의 힘 II",
        "잠복의 추가 강화가 1성의 +0|+1에서 +1|+1로 올라갑니다. 기본 잠복 효과까지 더해 공격력이 훨씬 빠르게 쌓이므로 파이크의 레벨 업과 적 정리가 수월해집니다.",
      ],
    ],
    builds: [
      {
        title: "내면의 야수 / 속임수 덱",
        condition: "6성 / 유물 슬롯 3개",
        slots: ["R0080", "R0116", "R0114"],
        tip: "카드 뽑기가 끝난 뒤 예언으로 덱 맨 위를 잠복 카드로 맞추세요. 속임수 덱으로 능력치를 보태고 내면의 야수의 압도로 방어를 뚫으면 적 넥서스에 큰 피해를 줄 수 있습니다.",
      },
      {
        title: "사악한 수확 / 공허 태생 껍질",
        condition: "유물 슬롯 3개",
        slots: ["R0090", "R0049", "R0040"],
        tip: "사악한 수확의 광역 피해 3으로 적 체력을 먼저 깎아 두세요. 이어서 추적자의 검의 소환 타격으로 처치할 적을 남기면 공허 태생 껍질의 키워드 흡수와 연쇄 처치가 자연스럽게 이어집니다.",
      },
    ],
  },
  {
    wiki,
    relicGuide,
    regional,
    cardSet: {
      title: "Data Dragon 카드",
      url: "https://dd.b.pvp.net/7_12_0/set4/ko_kr/data/set4-ko_kr.json",
    },
  },
);
