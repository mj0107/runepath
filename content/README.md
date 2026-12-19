# runepath 공략 관리

## 편집 순서

1. 원문 하나당 `sources/사이트/글.json` 하나를 둔다. 원문 주소와 실제 검토일, 직접 쓴 요약을 기록하고 `sources/index.ts`에 등록한다. 같은 글이 갱신되면 기존 파일을 수정해 Git에서 차이를 비교한다.
2. 게임 규칙과 이미지 참조는 `guides/챔피언/game-data.ts`에 정리한다. 한국어 이름이 바뀌어도 카드와 유물 코드는 유지한다.
3. 독자에게 보여 줄 조언은 `guide.ts`에서 편집한다. 섹션은 references, 조합은 sources로 근거를 연결한다. 커뮤니티 의견과 게임 효과를 구분한다. 투자 목표는 노드 해금 경로를 의미하지 않는다.
4. 공략 내용이 바뀌면 revision의 버전과 검토일을 바꾸고 아래에 변경점을 남긴다. 게임 패치는 효과를 다시 확인했을 때만 갱신한다. 자료 검토일은 원문 게시일과 다를 수 있다.
5. npm run lint와 npm run build를 실행한다. 원문 요약, 편집본, 변경 기록을 함께 커밋한다. 특정 공략의 이력은 git log -p -- content/guides/swain 으로 확인한다.

## 스웨인 변경 기록

- 1.1.2 / 패치 7.12 / 아이템, 키워드, 별 능력 효과도 한국어 공식 문구로 동기화한다.
- 1.1.1 / 패치 7.12 / 유물 목록과 미리보기의 효과를 한국어 공식 문구로 통일했다.
- 1.1.0 / 2026-12-16 / 패치 7.12
  - 기존 세 조합에 희귀 유물로 1마나 소환하는 조합을 추가했다. 동일 유물 두 개가 필요한 경우 슬롯을 각각 기록한다.
  - 투자 목표, 모험 중 선택, 적 처치 주문 대응과 캠페인 획득처를 추가했다.
  - 녹서스 공략의 관문 부수기와 역조 포대 조합에서 세 번째 슬롯은 runepath가 비용 감소를 위해 선택했다.
  - Reddit의 투자 토론은 개인 의견으로 참고했다. 영상 본문을 확인하지 못한 티어표와 자료 링크 모음은 추천 근거에서 제외했다.

## 공통 미리보기

클라이언트 컴포넌트에서 `@/app/_components/guide-text`의 `GuideText`에 text를 넘기면 공통 키워드, 아이템, 유물을 자동으로 찾는다. 챔피언 카드는 스웨인의 guide-text.tsx처럼 클라이언트 모듈에서 createGlossary(cards, aliases)를 한 번 호출하고 결과를 glossary 속성으로 넘긴다. 별칭은 생략할 수 있다. 문장 안에 버튼이 생기므로 링크나 버튼 안에는 넣지 않는다.

- [한국어 Core](https://dd.b.pvp.net/7_12_0/core/ko_kr/data/globals-ko_kr.json)의 keywords와 vocabTerms를 사용한다. 독립된 설명이 없는 용어는 툴팁을 생성하지 않는다.
- [한국어 아이템](https://dd.b.pvp.net/7_12_0/adventure/ko_kr/data/items-ko_kr.json)과 [한국어 유물](https://dd.b.pvp.net/7_12_0/adventure/ko_kr/data/relics-ko_kr.json)의 코드를 파일명으로 사용한다. 새 이미지는 public/lor/SOURCES.md에도 기록한다.

## 한국어 Data Dragon 동기화

- `pnpm sync:lor`로 scripts/dragon.mjs에 지정한 패치의 일반 카드 세트 11개, PvE 전용 tpoc, Core, Adventure의 유물 / 아이템 / 능력 JSON을 .cache/lor에 저장한다. 원본은 Git과 배포 파일에서 제외한다.
- `loadDragon()`으로 원본을 읽고 `indexDragon(data)`의 byId와 byName으로 찾는다. 이름 검색은 동명 카드와 변형을 모두 반환한다. 능력은 이름이 겹치는 경우가 많아 P 코드로 연결한다.
- content/guides 아래 챔피언 폴더에 공략 TS를 추가하거나 고친 뒤 동기화한다. 본문 이름과 R / P 코드를 찾아 cards.json, 공통 *.generated.json, 이미지, public/lor/dragon-sources.json을 생성한다. 생성 결과를 검토하고 공략과 함께 버전 관리한다. 빌드 시에는 다운로드하지 않는다.
- 이름이 겹치면 아이템과 유물, 수집 가능한 기본 카드를 우선한다. 한 글자나 일반어로 자주 쓰이는 단어는 일부 제외한다. 예외는 해당 폴더의 dragon.json에 {"include":["02NX007T2"],"exclude":["보석"]}처럼 지정한다. 같은 이름은 한 공략에서 한 종류만 표시한다.
- 유물, 아이템, 키워드, 별 능력 효과는 한국어 Data Dragon의 description에서 서식 태그만 제거하고 줄바꿈을 유지한다. 스웨인의 보조 노드 대상과 수치는 위키를 사용한다. 별자리 좌표, 추천 조합과 운영 판단, 챔피언의 길 등장 여부는 자동으로 추론하지 않는다.
- `pnpm sync:lor --offline`은 기존 캐시와 이미지만 사용한다. 패치 변경 시 version과 제공 세트 목록을 확인하고 `pnpm sync:lor --refresh`로 갱신한 뒤 편집 문구와 패치 표기를 재검토한다. Node.js와 curl이 필요하다.

## 챔피언 상세 페이지 추가

- content/guides의 챔피언별 디렉터리에 profile.ts, game-data.ts, guide.ts를 둔다. 공통 타입은 types.ts에 있다. 별자리 좌표는 위키의 왼쪽 아래 원점을 기준으로 하고 viewport에는 왼쪽 x, 위쪽 y, 너비, 높이를 넣는다. 보조 노드의 한국어 설명은 game-data.ts에서 위키 노드 이름으로 연결한다.
- 한국어 세트에 카드가 없으면 위키에서 확인한 카드 이미지를 profile.ts에 지정하고 언어와 출처를 표시한다. 동기화 대상과 별도로 public/lor/SOURCES.md에 기록한다.
- app/champions 아래 경로에서 공통 ChampionGuide에 해당 데이터를 전달한다. 검토한 가이드만 champion-card.tsx의 publishedGuides에 등록한다.

## 피들스틱 변경 기록

- 1.0.0 / 패치 7.12 / 2026-12-16
  - 룬테라 지역 글의 기본형과 덱 파괴형에 RuneterraRelics의 서사급 없는 조합을 추가했다. 보유 유물에 따른 교체와 투자 목표는 편집자 판단이다.
- 1.0.1 / 패치 7.12 / [한국어 tpoc](https://dd.b.pvp.net/7_12_0/tpoc/ko_kr/data/tpoc-ko_kr.json)의 카드와 효과로 교체했다. 별자리 배치와 보조 노드 연결은 위키를 참고한다.

## 별자리 갱신

- `pnpm sync:constellations`는 Python 3 표준 라이브러리와 curl을 사용해 위키 지도와 비용표를 가져온 뒤 기존 Data Dragon 동기화를 실행한다. 로컬 빌드와 페이지 조회는 저장된 결과를 사용한다.
- `content/sources/wiki/<slug>.json`의 url에 영문 위키 LoR 챔피언의 /PoC 문서를 지정하고 같은 이름의 가이드 디렉터리를 만들면 자동 수집 대상에 포함된다. 한 챔피언만 갱신하려면 `python3 scripts/constellations.py swain` 후 `pnpm sync:lor`를 실행한다.
- `data-json`에서 지도 PNG, 크기, 노드 좌표, 등급별 능력 ID를 읽는다. Stars List 표에서 능력 ID 또는 보조 별 이름으로 단일 노드 해금 비용을 찾는다. 선행 노드 비용을 합산하지 않는다. 표시 범위는 profile.ts의 viewport로 조절한다.
- 위키 좌표와 비용은 constellation.generated.ts에, 지도는 public/lor/constellations에 저장한다. 별 능력 이름과 효과는 위키 설명을 복사하지 않고 한국어 Data Dragon의 powers.generated.json을 참조한다. 생성 파일과 이미지 변경분을 함께 검토한다.
- 좌표 범위, PNG 크기, 비용 매핑이 맞지 않거나 알 수 없는 재화가 등장하면 위키 수집을 중단하고 기존 스냅샷을 유지한다. 새 보조 노드가 생기면 game-data.ts의 이름과 설명을 검토한다.
