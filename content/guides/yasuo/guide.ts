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
      win: "유닛 다섯 이상을 기절하거나 귀환시키면 야스오가 레벨 업합니다. 레벨 업하면 기절이나 귀환이 발동할 때마다 피해 2 대신 야스오가 직접 타격해 적을 바로 처치하기 쉬워집니다.",
    },
    tactics: [
      [
        "첫 손패",
        "나보리 척후병과 솔방울탄 묘목으로 초반 공격과 방어를 버티며 2성 타격 강화를 쌓으세요. 강철 폭풍은 2비용 신속 주문이라 공격력이 높은 적 유닛을 기절로 막아내고 레벨 업 횟수를 채우기 좋습니다.",
      ],
      [
        "운영 주의점",
        "레벨 업까지 한 번 남았다면 상대가 유닛을 더 전개할 때까지 기다렸다가 레벨 업과 함께 적 전장을 정리하세요.",
      ],
    ],
    growth: [
      [
        "2성 쉴 틈 없이",
        "시작 마나가 1 늘어나 야스오 소환이 앞당겨지고 아군이 타격할 때마다 공격력이 +1|+0씩 영구히 오릅니다. 레벨 업한 야스오가 기절한 적을 타격할 때도 공격력이 계속 쌓여 중후반 화력이 커집니다.",
      ],
      [
        "3성 바람을 따라 II",
        "1성에서는 공격 토큰이 있는 라운드에만 최강인 적을 기절시키지만 3성에서는 매 라운드 시작마다 발동합니다. 방어 라운드에도 상대의 가장 강한 유닛을 자동으로 묶어 두고 야스오의 타격까지 바로 연결할 수 있습니다.",
      ],
    ],
    builds: [
      {
        title: "야스오의 바람검 / 메아리치는 영혼",
        condition: "유물 슬롯 3개",
        slots: ["R0103", "R0061", "R0031"],
        tip: "야스오의 바람검의 시작 마나로 야스오를 일찍 소환하고 메아리치는 영혼으로 비용이 줄어든 강철 폭풍을 자주 뽑아 기절 횟수를 채우세요. 레벨 업하는 순간 폭풍의 검의 전체 기절이 터져 적 전장을 한 번에 정리할 수 있습니다.",
      },
      {
        title: "만년서리 / 수호 천사",
        condition: "유물 슬롯 3개",
        slots: ["R0018", "R0007", "R0031"],
        tip: "만년서리의 소환 시 기절로 레벨 업 횟수를 채우면 폭풍의 검의 전체 기절이 바로 이어집니다. 야스오가 쓰러져도 수호 천사로 부활하면서 만년서리의 기절이 한 번 더 발동합니다.",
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
