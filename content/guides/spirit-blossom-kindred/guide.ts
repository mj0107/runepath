import { zoePost, zoeSource } from "@/content/adventures/zoe-source";
import { edition } from "../edition";
import powerGlossary from "@/content/glossary/powers.generated.json";
import type { PowerPick } from "../types";
import { sources } from "@/content/sources";
import wiki from "@/content/sources/wiki/spirit-blossom-kindred.json";
import relicGuide from "@/content/sources/runeterra-relics/spirit-blossom-kindred.json";
import regional from "@/content/sources/dcinside/680516.json";

const glossary = powerGlossary as Record<string, { name: string; effect: string; rarity: string }>;
const pickPower = (id: string, note: string, core = false): PowerPick => {
  const entry = glossary[id];
  return { id, name: entry?.name ?? id, effect: entry?.effect ?? "", rarity: entry?.rarity as PowerPick["rarity"], note, ...(core ? { core: true } : {}) };
};

export default edition(
  {
    revision: { version: "1.1.5", patch: "7.12", reviewedAt: "2026-12-28" },
    overview: {
      headline: "표식을 확인한 뒤 교환하세요",
      intro:
        "저비용 유닛부터 교환해 야수의 광기를 만들고 비용이 줄었을 때 표식이 찍힌 적을 정리하세요.",
      win: "표식이 있는 적 다섯이 사망하고 야수 공격이 이뤄지면 데려가는 자가 영혼의 꽃 킨드레드로 레벨 업합니다. 레벨 업하면 20|20 능력치로 변하고 야수의 광기마다 직접 공격해 단번에 승부를 가를 수 있습니다.",
    },
    tactics: [
      [
        "첫 손패",
        "복수의 임프는 교환으로 쓰러져도 다시 살아나며 자신을 처치한 적에게 표식을 남겨 초반에 매우 유용합니다. 죽음을 내다보는 자로 방어를 버티거나 화살 세례로 표식을 미리 쌓아 두세요.",
      ],
      [
        "운영 주의점",
        "라운드 시작에 붙는 표식은 무작위 적에게 찍힙니다. 새 라운드의 표식 위치를 먼저 확인한 뒤 교전과 처치 순서를 정하세요.",
      ],
    ],
    growth: [
      [
        "2성 차오르는 공포",
        "시작 마나가 1 늘어나고 표식이 있는 적이 사망할 때마다 하루살이 아군과 챔피언 아군이 어디에 있든 +1|+0을 얻습니다. 표식 처치를 쌓을수록 데려가는 자와 야수 공격 화력이 눈에 띄게 커집니다.",
      ],
      [
        "3성 킨드레드의 표식 II",
        "야수의 광기를 생성하고 비용을 줄이는 조건이 1성의 아군 사망에서 아무 유닛 사망으로 넓어집니다. 적 유닛을 처치해도 비용이 줄어들어 야수의 광기를 훨씬 자주 사용할 수 있습니다.",
      ],
    ],
    builds: [
      {
        title: "메아리치는 영혼 / 대장군의 대책",
        adventures: ["zoe"],
        zoeEvidence: "guides",
        condition: "10성 조이 모험 주문 제어",
        priority: "consensus",
        additionalSources: [zoeSource(3, 7, 665), zoePost(682887), zoePost(681146), regional],
        slots: ["R0061", "R0020", "R0080"],
        rune: { id: "P0084" },
        tip: "매 라운드 싼 챔피언 주문으로 표식 처치를 쌓은 뒤 비용이 줄어든 야수의 광기로 몰아치세요. 표식이 찍힌 포로부터 라운드가 끝나기 전에 끊어 적 증원을 막는 게 중요합니다.",
      },
      {
        title: "화학공학 복제기 / 얼음 무덤",
        adventures: ["zoe"],
        zoeEvidence: "guide",
        condition: "10성 조이 모험 주문 복제",
        priority: "adventure",
        slots: ["R0048", "R0109", "R0080"],
        rune: { id: "P0819" },
        tip: "얼음 무덤으로 데려가는 자를 안전하게 전장에 소환하세요. 마나 보석이 6개 이상 모이면 화학공학 복제기로 비용이 줄어든 야수의 광기와 주문을 두 번씩 써서 상대를 몰아붙이기 좋습니다.",
      },
    ],
    powers: [
      pickPower("P0084", "생성되는 야수의 광기 비용을 1 줄여 표식 처치 템포를 크게 앞당깁니다.", true),
      pickPower("P0062", "데려가는 자를 사용할 때 하루살이 복사본을 소환해 화력과 표식 누적을 두 배로 늘립니다.", true),
      pickPower("P0819", "챔피언이나 하루살이 아군이 적을 처치할 때마다 주문 마나를 회복해 주문을 이어 쓰기 좋습니다."),
      pickPower("P0736", "하루살이 아군 모두에게 +3|+3을 부여해 초반 교환과 야수 공격이 훨씬 강해집니다."),
      pickPower("P0862", "공격 준비 상태인 하루살이 아군이 피해를 입거나 사망하지 않아 안전하게 공격할 수 있습니다."),
      pickPower("P0376", "라운드마다 처음으로 사망한 아군을 부활시켜 소모 부담을 줄이고 한 번 더 교환할 수 있게 합니다."),
      pickPower("P0377", "아군이 사망할 때마다 적 넥서스에 피해를 1씩 누적해 마무리 부담을 덜어 줍니다."),
    ],
    powersNote: "아군 사망으로 야수의 광기 비용을 줄이는 구조이므로 하루살이 아군을 과도하게 살려 두면 오히려 주문 회전이 느려질 수 있습니다. 사망 시너지를 해치는 선택지는 피하세요.",
    powerRefs: [sources.riotPowers],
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
