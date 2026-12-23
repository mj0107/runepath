import powers from "./powers-2026-12-20.json";

type Revision = (string | { before: string; after: string })[];
type ChampionRow = (typeof powers)[number] & { revision?: Revision };

type UpdateSection = {
  title: string;
  changes: { kind: string; text: string }[];
  links: { href: string; label: string }[];
  champions?: ChampionRow[];
};

const revisions: Partial<Record<string, Revision>> = {
  "aatrox": [
    "장비를 장착할 저비용 유닛이 부족한 상태에서 장비만 늘리는 능력을 고르면 초반 손패가 말릴 수 있습니다. 이미 내면의 야수 유물을 쓰는 조합이라면 압도를 주는 파괴",
    { before: "(P0071)", after: "" },
    "의 우선도는 낮습니다.",
  ],
  "jayce": [
    "주문술사",
    { before: "(P0113)", after: "" },
    "나 헬리아의 잔재",
    { before: "(P0234)", after: "" },
    "처럼 주문 비용을 1 줄이는 능력은 6비용 주문을 5비용으로 만들어 제이스의 레벨 업",
    { before: " 및", after: "과" },
    " 6비용 이상 주문 시너지가 발동하지 않으므로 피하세요.",
  ],
  "lux": [
    "보석 수급 능력을 먼저 ",
    { before: "집는", after: "고르는" },
    " 편이 안정적입니다.",
  ],
  "udyr": [
    "생성 카드 비용을 늘리는 뜻밖의 탄생",
    { before: "(P0485)", after: "" },
    " 같은 변형 규칙이나 아군을 동상에 걸리게 하는 불안감",
    { before: "(P0874)", after: "" },
    "은 태세 전환 운영을 크게 방해합니다.",
  ],
  "aurelion-sol": [
    "생성 카드의 비용을 높이는 모험 ",
    { before: "변조는", after: "규칙은" },
    " 아우렐리온 솔 운영을 크게 늦추므로 주의해야 합니다.",
  ],
};

export const updates: { date: string; sections: UpdateSection[] }[] = [
  {
    date: "2026-12-23",
    sections: [
      {
        title: "아트록스 공략에 별벼림 건틀릿 조합을 추가했어요",
        changes: [
          { kind: "추가", text: "다르킨의 검이 없을 때는 빛나는 구로 바꿔도 시작 마나를 1 더 얻을 수 있어요." },
          { kind: "수정", text: "숨겨진 고서로 주문 마나를 채워 세계의 종결자를 쓰는 방법을 덧붙였어요." },
        ],
        links: [{ href: "/champions/aatrox", label: "아트록스 공략" }],
      },
      {
        title: "공략 본문에서도 추천 능력 툴팁을 볼 수 있어요",
        changes: [
          { kind: "추가", text: "본문에 나오는 추천 능력에 마우스를 올리면 효과를 보고 추천 능력 목록으로 바로 이동할 수 있어요." },
          { kind: "수정", text: "‘거대한 반향’에서 ‘거대’만 키워드로 잡히던 툴팁 오탐을 고쳤어요." },
        ],
        links: [{ href: "/champions/darius", label: "다리우스 공략" }],
      },
      {
        title: "다리우스 공략에 거대한 반향과 속임수 덱 조합을 추가했어요",
        changes: [
          { kind: "추가", text: "사기 주사위로 어떤 능력을 찾을지, 지원 챔피언을 중심으로 싸울 때 어떤 유물을 쓸지 정리했어요." },
          { kind: "수정", text: "능력과 유물 설명을 실제 게임 효과에 맞게 다듬었어요." },
        ],
        links: [{ href: "/champions/darius", label: "다리우스 공략" }],
      },
      {
        title: "챔피언 공략의 한국어 문장을 자연스럽게 다듬었어요",
        changes: [
          { kind: "수정", text: "챔피언 90개의 공략 문장을 점검해 73명의 어색한 표현 154건을 고쳤어요." },
        ],
        links: [{ href: "/", label: "챔피언 목록" }],
      },
      {
        title: "챔피언 공략을 열 때 발생하던 오류를 고쳤어요",
        changes: [
          { kind: "수정", text: "한국어와 영어 페이지에서 공략을 불러오는 동안 안내 문구가 보여요." },
        ],
        links: [],
      },
      {
        title: "패치노트에서 같은 날 변경을 주제별로 나눠 볼 수 있어요",
        changes: [
          { kind: "수정", text: "하루에 성격이 다른 변경이 여러 개 있을 때 주제별 제목과 관련 링크를 나눠서 보여 줘요." },
        ],
        links: [],
      },
      {
        title: "챔피언 15명의 추천 능력에 ‘떴다, 징크스!’를 추가했어요",
        changes: [
          { kind: "추가", text: "스웨인, 애니, 진, 럭스, 베이가 등 챔피언 15명의 추천 능력에 ‘떴다, 징크스!’를 추가했어요." },
        ],
        links: [],
      },
      {
        title: "휴대폰에서도 지역을 한 번에 선택할 수 있어요",
        changes: [
          { kind: "수정", text: "챔피언 목록에 모든 지역 버튼이 한눈에 보여요. 선택한 지역을 다시 누르면 지역 필터가 풀려요." },
        ],
        links: [{ href: "/", label: "챔피언 목록" }],
      },
    ],
  },
  {
    date: "2026-12-21",
    sections: [
      {
        title: "영어 공략과 언어 전환을 추가했어요",
        changes: [
          { kind: "추가", text: "메뉴에서 EN을 누르면 같은 페이지를 영어로 볼 수 있어요. 챔피언 이름은 한국어와 영어로 검색할 수 있어요." },
          { kind: "수정", text: "영어 페이지에서 잘못된 주소를 열면 영어로 안내하고 영어 챔피언 목록으로 돌아갈 수 있어요." },
          { kind: "수정", text: "언어를 바꿀 때 보던 스크롤 위치가 유지돼요." },
        ],
        links: [],
      },
      {
        title: "추천 유물을 게임 화면처럼 배치하고 조합을 보강했어요",
        changes: [
          { kind: "추가", text: "성급에 따라 추천 유물이 달라지는 공략에서 조합별 추천 이유를 비교할 수 있어요. 베인은 6성 능력을 찍기 전에는 공포분쇄 도끼를, 찍은 뒤에는 숨겨진 고서를 추천해요." },
          { kind: "추가", text: "조합 버튼에서 유물 세 개를 모두 볼 수 있어요. 유물을 바꾸면 버튼의 아이콘과 등급별 개수도 함께 바뀌어요." },
          { kind: "추가", text: "블라디미르와 킨드레드는 교체 버튼을 누르면 해당 슬롯에 장착할 수 있는 유물이 보여요. 킨드레드는 같은 소환 유물을 두 번 고를 수 있어요." },
          { kind: "수정", text: "유물 사이 간격을 줄이고 이름 아래에 등급과 효과를 표시했어요. 글자를 크게 키우면 설명이 아이콘 아래로 내려가요." },
          { kind: "수정", text: "유물 도감에서 챔피언별 추천 유물 세 개의 이름을 아이콘 순서대로 볼 수 있어요." },
          { kind: "수정", text: "유미의 조합 버튼에 추천 성급을 표시했어요. 마나순환을 찍기 전과 후에 어떤 유물을 왜 추천하는지 나눠서 설명했어요." },
        ],
        links: [
          { href: "/champions/vayne", label: "베인 공략" },
          { href: "/champions/kaisa", label: "카이사 공략" },
          { href: "/champions/yuumi", label: "유미 공략" },
          { href: "/champions/vladimir", label: "블라디미르 공략" },
          { href: "/champions/kindred", label: "킨드레드 공략" },
        ],
      },
      {
        title: "툴팁과 검색 설명, 패치노트 정리를 다듬었어요",
        changes: [
          { kind: "수정", text: "유물이나 룬을 장착하는 문장에서 아이템 ‘장착’ 툴팁이 잘못 뜨지 않도록 고쳤어요." },
          { kind: "수정", text: "‘마나 보석’에 ‘보석’ 카드 설명이 뜨던 문제를 고쳤어요." },
          { kind: "수정", text: "검색 결과에서 챔피언별 운영법을 미리 볼 수 있도록 공략마다 다른 설명을 넣었어요." },
          { kind: "수정", text: "날짜별로 패치노트를 추가, 수정, 삭제 순으로 정리했어요." },
        ],
        links: [],
      },
    ],
  },
  {
    date: "2026-12-20",
    sections: [
      {
        title: "챔피언 90명의 공략에 추천 능력을 추가했어요",
        changes: [
          { kind: "추가", text: "공략 목차에서 ‘능력’을 누르면 추천 능력의 효과와 등급을 볼 수 있어요. 먼저 고르면 좋은 능력에는 ‘핵심’ 표시를 붙였어요." },
          { kind: "수정", text: "휴대폰에서 누르기 어려웠던 공략 목차의 버튼을 키우고, 항목이 길면 다음 줄로 넘어가게 했어요." },
          { kind: "삭제", text: "공략 출처 목록에서 게임 데이터 파일로 연결되던 링크를 뺐어요." },
        ],
        champions: powers.map((row) => ({ ...row, revision: revisions[row.slug] })),
        links: [],
      },
    ],
  },
  {
    date: "2026-12-19",
    sections: [
      {
        title: "챔피언 공략과 유물 도감을 열었어요",
        changes: [
          { kind: "추가", text: "챔피언을 고르면 첫 손패에 남길 카드부터 모험 운영법, 추천 유물 조합까지 한곳에서 볼 수 있어요." },
          { kind: "추가", text: "공략에 나온 별자리 능력을 누르면 지도에서 해당 별의 위치를 찾을 수 있어요. 카드와 키워드 설명도 본문에서 바로 볼 수 있어요." },
          { kind: "추가", text: "유물 도감에서 이름으로 검색하거나 등급별로 모아 보세요. 유물을 고르면 어떤 챔피언에게 잘 맞는지 알 수 있어요." },
        ],
        links: [
          { href: "/", label: "챔피언 목록" },
          { href: "/relics", label: "유물 도감" },
        ],
      },
    ],
  },
];
