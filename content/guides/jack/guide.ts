import { edition } from "../edition";
import wiki from "@/content/sources/wiki/jack.json";
import relicGuide from "@/content/sources/runeterra-relics/jack.json";
import regional from "@/content/sources/dcinside/680511.json";

export default edition(
  {
    revision: { version: "1.0.0", patch: "7.12", reviewedAt: "2026-12-17" },
    overview: {
      headline: "마나를 먼저 쓴 뒤 동전을 나눠 쓰세요",
      intro: "공격 전에 마나를 여러 번 회복해 아군 전체의 공격력을 높이세요.",
      win: "한 라운드에 마나를 12 이상 사용하면 잭이 레벨 업합니다. 레벨 업 뒤에는 압도를 얻고 타격 시 동전을 2장씩 생성하며 마나를 회복할 때마다 공격력까지 함께 올라 마무리가 쉬워집니다.",
    },
    tactics: [
      [
        "첫 손패",
        "사망 시 동전을 남기는 1비용 소매치기와 마나 회복에 맞춰 공격력이 오르는 2비용 미치광이 늙은 뱁즈를 우선 남기세요. 체력이 1 남은 적을 정리하며 적 넥서스까지 긁을 수 있는 1비용 주문 혀어어어업상도 초반 마나 소비에 유용합니다.",
      ],
      [
        "운영 주의점",
        "추가 공격을 노린다면 첫 공격에서 잭이 살아남을 적을 고르세요.",
      ],
    ],
    growth: [
      [
        "2성 물고기와의 동침",
        "시작 마나가 1 늘어 잭 소환과 초반 동전 준비가 빨라집니다. 공격 토큰을 얻을 때마다 일회용 내기 결투가 손에 들어와 공격 라운드에 쓸 수단이 꾸준히 보충됩니다.",
      ],
      [
        "3성 상황을 바꾸다 II",
        "마나를 회복할 때마다 아군 전체에 +1|+0을 주는 기존 효과에 모든 적에게 피해를 1 입히는 광역 피해가 추가됩니다. 동전과 조율로 마나를 나눠 회복하면 공격 전에 적 전장을 한꺼번에 깎아 내기 쉽습니다.",
      ],
    ],
    builds: [
      {
        title: "죽음의 항거 / 응축기",
        condition: "유물 슬롯 3개",
        slots: ["R0059", "R0075", "R0058"],
        tip: "죽음의 항거 덕분에 공격 중 죽지 않는 잭으로 계속 타격해 동전을 모으세요. 응축기로 유용한 아군을 복사해 두고 별에게 선택받은 자로 강화된 잭과 함께 동전을 터뜨려 3성 전체 피해로 몰아치면 됩니다.",
      },
      {
        title: "대장군의 대책 / 무덤지기의 삽",
        condition: "유물 슬롯 3개",
        slots: ["R0020", "R0014", "R0019"],
        tip: "광전사의 죔쇠로 피해를 버틸 때마다 잭에게 +2|+2를 쌓으세요. 동전으로 회복한 마나는 대장군의 대책 챔피언 주문과 무덤지기의 삽으로 뽑은 일회용 카드에 쏟아부으면 됩니다.",
      },
    ],
  },
  {
    wiki,
    relicGuide,
    regional,
    cardSet: {
      title: "Data Dragon 카드",
      url: "https://dd.b.pvp.net/7_12_0/set7/ko_kr/data/set7-ko_kr.json",
    },
  },
);
