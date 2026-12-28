import { zoePost, zoeSource } from "@/content/adventures/zoe-source";
import { edition } from "../edition";
import powerGlossary from "@/content/glossary/powers.generated.json";
import type { PowerPick } from "../types";
import { sources } from "@/content/sources";
import wiki from "@/content/sources/wiki/lissandra.json";
import relicGuide from "@/content/sources/runeterra-relics/lissandra.json";

const glossary = powerGlossary as Record<string, { name: string; effect: string; rarity: string }>;
const pickPower = (id: string, note: string, core = false): PowerPick => {
  const entry = glossary[id];
  return { id, name: entry?.name ?? id, effect: entry?.effect ?? "", rarity: entry?.rarity as PowerPick["rarity"], note, ...(core ? { core: true } : {}) };
};

export default edition(
  {
    revision: { version: "1.1.5", patch: "7.12", reviewedAt: "2026-12-28" },
    overview: {
      headline: "초읽기가 짧은 명소부터 깨우세요",
      intro:
        "명소를 깐 뒤 주문과 스킬로 초읽기를 당겨 거대 유닛을 연달아 소환하는 챔피언입니다.",
      win: "비용이 8 이상인 아군을 둘 이상 소환하면 리산드라가 레벨 업하고 손에 주시자 1장을 얻습니다. 레벨 업 뒤에는 아군 넥서스에 강인함이 붙고 매 라운드 비용 0인 일회용 얼음 파편도 생깁니다.",
    },
    tactics: [
      [
        "첫 손패",
        "얼음 노예를 깔거나 앞당겨 주는 2비용 유닛 노예의 징조를 우선 남기세요. 1비용 주문 갈라지는 얼음은 다음 라운드 적을 동상으로 묶으며 초읽기를 당기기 좋고 3비용 노예 방벽은 아군 주문 피해를 버티며 전장을 지키기 좋습니다.",
      ],
      [
        "운영 주의점",
        "전장에 명소가 너무 많으면 방어할 자리가 막힙니다. 초읽기가 짧은 명소부터 한 번에 하나씩 깨워 빈칸을 유지하세요.",
      ],
    ],
    growth: [
      [
        "2성 서리가 몰려온다",
        "시작 마나가 1 늘어 1라운드부터 노예의 징조로 얼음 노예를 바로 꺼낼 수 있습니다. 매 라운드 손에 냉기에 굴복하라가 생기거나 비용이 줄어 명소 초읽기를 꾸준히 당기기도 수월합니다.",
      ],
      [
        "3성 냉기의 지배 II",
        "1성의 명소 2라운드 진행 효과에 더해 거대 유닛을 소환할 때마다 무작위 키워드가 붙습니다. 깨어난 얼음 노예나 주시자가 압도나 주문 방어막 같은 키워드를 얻어 마무리 힘이 커집니다.",
      ],
    ],
    builds: [
      {
        adventures: ["zoe"],
        zoeTip: "손에서 리산드라를 내면 능력치가 두 배인 2레벨 챔피언 5장을 덱에 섞고 그중 1장을 뽑습니다. 얼음 파편으로 포로를 정리한 뒤 리산드라 바로 오른쪽에 대형 추종자를 두고 공격하세요. 유령 가위가 그 추종자에게 하루살이를 부여하고 복사본도 함께 공격합니다.",
        title: "얼음 무덤 / 수호자의 서약",
        condition: "6성 추천 / 유물 슬롯 3개",
        stage: { star: 6, reason: "게임을 시작할 때 서리방패 노예마다 아이템이 두 개씩 붙습니다. 유령 가위로 강화된 추종자를 복사해 함께 공격하세요." },
        priority: "general",
        additionalSources: [zoeSource(3, 6, 416)],
        slots: ["R0109", "R0064", "R0092"],
        tip: "얼음 무덤으로 리산드라를 보태고 공격할 때는 유령 가위를 낀 리산드라 오른쪽에 대형 추종자를 두세요. 하루살이 복사본이 공격 준비 상태로 함께 소환돼 전장을 빠르게 밀어붙일 수 있습니다.",
      },
      {
        title: "드레드웨이 추격포 / 드레드웨이 추격포",
        condition: "3성 추천 / 유물 슬롯 3개",
        stage: { star: 3, reason: "드레드웨이 추격포 두 개로 경고 사격을 네 장 받습니다. 마나를 쓰지 않고 명소의 초읽기를 줄일 수 있습니다." },
        priority: "accessible",
        slots: ["R0021", "R0021", "R0007"],
        tip: "드레드웨이 추격포로 얻는 비용 0 경고 사격은 전장에 명소가 깔린 뒤 나눠 쓰세요. 주문마다 초읽기가 2라운드씩 줄어 거대 유닛을 빠르게 깨울 수 있습니다.",
      },
      {
        title: "주시자의 우상 / 감시자의 판금 / 얼음 무덤",
        adventures: ["zoe"],
        zoeEvidence: "guide",
        condition: "10성 조이 모험",
        priority: "adventure",
        slots: ["R0190", "R0159", "R0109"],
        communitySources: [zoePost(682887), zoePost(684320), zoeSource(2, 6, 405)],
        tip: "강인함을 가진 아군이 얼음 파편의 피해를 버티면 주시자의 우상이 아군 명소의 초읽기를 앞당깁니다. 리산드라가 나온 뒤에는 보호막이 사라져야 피해를 받아 판금으로 성장할 수 있습니다.",
      },
    ],
    powers: [
      pickPower("P0111", "매 라운드 주문 마나를 회복해 명소 초읽기를 당길 주문을 꾸준히 쓰기 좋습니다.", true),
      pickPower("P0113", "모든 주문 비용이 줄어 냉기에 굴복하라와 방어 주문을 더 가볍게 돌릴 수 있습니다.", true),
      pickPower("P0221", "시작부터 얼음 노예가 깔려 첫 라운드부터 초읽기 진행 효과를 바로 누립니다.", true),
      pickPower("P0599", "사용한 주문의 일회용 복사본이 생겨 한 라운드에 초읽기를 여러 번 앞당깁니다."),
      pickPower("P0084", "손에 생성되는 냉기에 굴복하라와 얼음 파편 비용을 줄여 전개 속도를 높입니다."),
      pickPower("P0384", "명소 카드를 낸 비용만큼 마나를 돌려받아 주문과 방어 유닛을 함께 전개합니다."),
      pickPower("P0026", "라운드 첫 주문 비용 한도 내에서 주문 마나를 회복해 운영 부담을 줄입니다."),
      pickPower("P0104", "매 라운드 일회용 단검이 생겨 스타 파워의 초읽기 진행을 공짜로 발동하기 좋습니다."),
    ],
    powersNote: "명소를 지나치게 늘리는 능력은 방어할 전장 칸을 막아 불리해질 수 있으니, 초읽기를 당기거나 주문 회전율을 높이는 능력을 우선하세요.",
    powerRefs: [sources.riotPowers],
  },
  {
    wiki,
    relicGuide,
    cardSet: {
      title: "Data Dragon 카드",
      url: "https://dd.b.pvp.net/7_12_0/set4/ko_kr/data/set4-ko_kr.json",
    },
  },
);
