import { edition } from "../edition";
import wiki from "@/content/sources/wiki/soraka.json";
import relicGuide from "@/content/sources/runeterra-relics/soraka.json";
import regional from "@/content/sources/dcinside/680512.json";

export default edition(
  {
    revision: { version: "1.0.0", patch: "7.12", reviewedAt: "2026-12-17" },
    overview: {
      headline: "다친 아군을 살려 두세요",
      intro:
        "체력이 높은 아군으로 적의 공격을 버틴 뒤 소라카의 지원으로 회복을 반복하세요.",
      win: "피해를 입은 아군을 4번 이상 치료하면 소라카가 레벨 업합니다. 이후에는 지원으로 체력을 완전히 회복시키고 매 라운드 첫 치료마다 카드 1장까지 뽑아 뒷심이 강해집니다.",
    },
    tactics: [
      [
        "첫 손패",
        "베푸는 자와 별치기를 우선 남겨 보석 회복과 초반 화력을 함께 챙기세요. 쉿은 까다로운 적의 키워드나 효과를 끊어야 할 상대가 아니면 초반에 무리해 들고 갈 필요는 없습니다.",
      ],
      [
        "운영 주의점",
        "소라카 오른쪽에는 체력이 가득 찬 아군보다 피해를 입은 아군을 배치하세요. 그래야 치료 횟수와 번영의 능력치 증가를 놓치지 않습니다.",
      ],
    ],
    growth: [
      [
        "2성 별의 응답",
        "매 라운드 시작마다 손에 별의 확산 1장을 생성하며 이미 들고 있으면 비용을 2 줄여 줍니다. 별도의 시작 마나 보너스는 없지만 다친 아군 여러 명을 저렴하게 한꺼번에 회복해 성장 속도를 크게 끌어올릴 수 있습니다.",
      ],
      [
        "3성 번영 II",
        "아군을 회복할 때 오르는 능력치가 1성의 +1|+1 고정에서 회복한 체력 1당 +1|+1로 바뀝니다. 한 번에 최대 +3|+3까지 오르므로 체력이 크게 깎인 아군을 치료할수록 전장이 빠르게 단단해집니다.",
      ],
    ],
    builds: [
      {
        title: "천상의 지팡이 / 잔인한 실험",
        condition: "유물 슬롯 3개",
        slots: ["R0153", "R0122", "R0159"],
        tip: "잔인한 실험으로 아군에게 피해 1과 압도, 여파를 먼저 준 뒤 소라카나 별의 확산으로 회복하세요. 3성 능력의 최대 +3|+3 강화와 감시자의 판금, 천상의 지팡이의 결집을 함께 터뜨리기 좋습니다.",
      },
      {
        title: "잔인한 실험 / 바위의 위력",
        condition: "유물 슬롯 3개",
        slots: ["R0122", "R0091", "R0082"],
        tip: "바위의 위력으로 소라카의 체력을 올려 거대함 조건을 채우면 별벼림 건틀릿의 시작 마나를 바로 챙길 수 있습니다. 체력이 넉넉한 아군을 일찍 펼쳐 잔인한 실험의 피해 1을 버티며 회복 성장을 쌓으세요.",
      },
    ],
  },
  {
    wiki,
    relicGuide,
    regional,
    cardSet: {
      title: "Data Dragon 카드",
      url: "https://dd.b.pvp.net/7_12_0/set3/ko_kr/data/set3-ko_kr.json",
    },
  },
);
