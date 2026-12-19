import { edition } from "../edition";
import wiki from "@/content/sources/wiki/gwen.json";
import relicGuide from "@/content/sources/runeterra-relics/gwen.json";
import regional from "@/content/sources/dcinside/652162.json";

export default edition(
  {
    revision: { version: "1.0.0", patch: "7.12", reviewedAt: "2026-12-17" },
    overview: {
      headline: "그웬을 두 번째에 놓으세요",
      intro:
        "그웬을 두 번째 자리에 두면 첫 공격자가 받는 신성 공격력 증가를 그웬도 함께 얻습니다. 공격 스킬의 흡수로 잃은 넥서스 체력까지 되찾을 수 있습니다.",
      win: "그웬이 피해를 10 이상 입히면 레벨 업합니다. 레벨 업 뒤에는 공격할 때 그웬의 공격력 2마다 적 넥서스의 체력을 1씩 흡수해 피해량과 회복량이 크게 늘어납니다.",
    },
    tactics: [
      [
        "첫 손패",
        "초반부터 신성 수치를 쌓을 1비용 활기찬 주최자와 공포를 가진 2비용 유령 집사를 우선 남기세요. 다음 라운드 공격이나 방어를 보탤 1비용 즉발 주문 묘목 던지기도 챙겨 두면 초반 전장 유지에 보탬이 됩니다.",
      ],
      [
        "운영 주의점",
        "신성 유닛은 적극적으로 교환하되 그웬과 함께 공격할 한 자리는 남겨 두세요.",
      ],
    ],
    growth: [
      [
        "2성 바느질",
        "시작 마나가 1 늘어 초반 신성 유닛을 더 빠르게 전개할 수 있습니다. 가장 왼쪽 공격 유닛이 얻는 신성 공격력을 오른쪽 공격 유닛도 함께 받아 그웬을 두 번째에 배치했을 때 공격력이 크게 오릅니다.",
      ],
      [
        "3성 노랫가락 II",
        "1성에서는 공격 토큰이 없는 라운드에만 유령 악단이 나왔지만 3성에서는 매 라운드 시작마다 소환됩니다. 신성 중첩이 두 배 가까이 빨리 쌓여 그웬이 나오기 전부터 높은 공격력을 준비할 수 있습니다.",
      ],
    ],
    builds: [
      {
        title: "그림자의 사도 / 돌풍",
        condition: "6성 / 유물 슬롯 3개",
        slots: ["R0060", "R0050", "R0017"],
        tip: "그림자의 사도로 신성 아군을 희생해 그웬의 비용을 줄이면서 신성 수치까지 함께 쌓으세요. 돌풍의 정찰과 루덴의 폭풍을 조합하면 한 라운드에 두 번 공격해 흡수 피해가 크게 늘어납니다.",
      },
      {
        title: "추적자의 검 / 루덴의 폭풍",
        condition: "유물 슬롯 3개",
        slots: ["R0040", "R0017", "R0001"],
        tip: "추적자의 검의 소환 타격으로 그웬의 레벨 업을 앞당기세요. 이어서 크라운가드 유산의 결집과 루덴의 폭풍이 더해져 같은 라운드에 한 번 더 흡수 공격을 넣을 수 있습니다.",
      },
    ],
  },
  {
    wiki,
    relicGuide,
    regional,
    cardSet: {
      title: "Data Dragon 카드",
      url: "https://dd.b.pvp.net/7_12_0/set6/ko_kr/data/set6-ko_kr.json",
    },
  },
);
