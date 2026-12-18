import { edition } from "../edition";
import wiki from "@/content/sources/wiki/yasuo.json";
import relicGuide from "@/content/sources/runeterra-relics/yasuo.json";
import regional from "@/content/sources/dcinside/680509.json";

export default edition(
  {
    revision: { version: "1.0.0", patch: "7.12", reviewedAt: "2026-12-17" },
    overview: {
      headline: "야스오를 낸 뒤 기절을 이어 가세요",
      intro:
        "라운드 시작 기절에 맞춰 야스오를 미리 전개하고 남은 적을 주문으로 묶으세요.",
      win: "레벨 업 조건 / 유닛 다섯 이상을 기절 또는 귀환시켜야 합니다.",
    },
    tactics: [
      [
        "첫 손패",
        "초반 후보는 나보리 척후병 / 솔방울탄 묘목 / 강철 폭풍입니다. 선공이면 먼저 낼 유닛을, 후공이면 첫 공격을 막을 수단을 남기세요.",
      ],
      [
        "모험 중 선택",
        "레벨 업까지 한 번 남았다면 적이 더 전개할 때까지 기다리세요.",
      ],
    ],
    growth: [
      [
        "첫 목표 / 2성 쉴 틈 없이",
        "시작 마나가 늘면 나보리 척후병 등 초반 카드를 더 일찍 쓸 수 있습니다.",
      ],
      [
        "3성 / 바람을 따라 II",
        "강화되는 효과 / 라운드 시작: 최강인 적을 기절시킵니다.",
      ],
    ],
    builds: [
      {
        title: "야스오의 바람검 / 메아리치는 영혼",
        condition: "유물 슬롯 3개",
        slots: ["R0103", "R0061", "R0031"],
        tip: "야스오의 바람검 시작 마나로 야스오를 일찍 내고, 메아리치는 영혼(저렴한 강철 폭풍)으로 스택을 쌓아 폭풍의 검 레벨 업 전체 기절로 전장을 정리하세요.",
      },
      {
        title: "만년서리 / 수호 천사",
        condition: "유물 슬롯 3개",
        slots: ["R0018", "R0007", "R0031"],
        tip: "만년서리 소환 기절로 레벨 업 스택을 채워 폭풍의 검 전체 기절을 터뜨리고, 수호 천사로 부활하면 만년서리 기절이 한 번 더 발동합니다.",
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
